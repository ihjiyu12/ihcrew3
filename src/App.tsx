import { useCallback, useEffect, useState } from 'react';
import BottomNav from './components/BottomNav';
import ChatSchedulerScreen from './components/ChatSchedulerScreen';
import CreatePostScreen from './components/CreatePostScreen';
import HomeFeedScreen, { type SortOption } from './components/HomeFeedScreen';
import MeetingZonesScreen from './components/MeetingZonesScreen';
import OnboardingScreen from './components/OnboardingScreen';
import PhoneFrame from './components/PhoneFrame';
import ProfileScreen from './components/ProfileScreen';
import RecruitmentDetailScreen from './components/RecruitmentDetailScreen';
import {
  INITIAL_CHAT_MESSAGES,
  INITIAL_RECRUITMENTS,
  INITIAL_STUDENT_PROFILE,
} from './data/mockData';
import { fetchTeamPosts, supabase } from './lib/supabase';
import type {
  ChatMessage,
  PortfolioLink,
  RecruitmentPost,
  RoleCategory,
  StudentProfile,
  TabKey,
} from './types';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authEmail, setAuthEmail] = useState('202612045@itc.ac.kr');
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [posts, setPosts] = useState<RecruitmentPost[]>(INITIAL_RECRUITMENTS);
  const [isLoadingPosts, setIsLoadingPosts] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<RoleCategory>('전체');
  const [sortBy, setSortBy] = useState<SortOption>('최신순');
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [appliedPostIds, setAppliedPostIds] = useState<string[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [unreadChatCount, setUnreadChatCount] = useState(1);
  const [selectedZoneId, setSelectedZoneId] = useState('zone-library');
  const [profile, setProfile] = useState<StudentProfile>(INITIAL_STUDENT_PROFILE);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const loadPostsFromSupabase = useCallback(
    async (category: RoleCategory, sort: SortOption) => {
      setIsLoadingPosts(true);
      const { posts: fetched, error } = await fetchTeamPosts(category, sort);

      if (error) {
        // Fallback to local mock data filtered & sorted so UI never breaks
        const fallback = INITIAL_RECRUITMENTS.filter((p) =>
          category === '전체'
            ? true
            : p.roles.some((r) => r.category === category)
        ).sort((a, b) => {
          if (sort === '마감임박순') return a.dDayNumber - b.dDayNumber;
          if (sort === '신뢰지수순') return b.leaderTrustScore - a.leaderTrustScore;
          return b.createdAt - a.createdAt;
        });
        setPosts(fallback);
        setIsLoadingPosts(false);
        return;
      }

      setPosts(fetched);
      setIsLoadingPosts(false);
    },
    []
  );

  // Fetch team_posts on load and whenever category/sort changes
  useEffect(() => {
    void loadPostsFromSupabase(selectedCategory, sortBy);
  }, [selectedCategory, sortBy, loadPostsFromSupabase]);

  // Subscribe to realtime INSERT/UPDATE/DELETE on team_posts
  useEffect(() => {
    const channel = supabase
      .channel('team_posts_realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'team_posts' },
        () => {
          void loadPostsFromSupabase(selectedCategory, sortBy);
        }
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [selectedCategory, sortBy, loadPostsFromSupabase]);

  // Listen to Supabase auth state
  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user?.email) {
        setAuthEmail(data.session.user.email);
        setIsAuthenticated(true);
      }
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user?.email) {
        setAuthEmail(session.user.email);
        setIsAuthenticated(true);
      }
    });

    return () => {
      subscription.subscription.unsubscribe();
    };
  }, []);

  const handleAuthenticated = (email: string, methodLabel: string) => {
    setAuthEmail(email);
    setProfile((prev) => ({ ...prev, email }));
    setIsAuthenticated(true);
    setActiveTab('home');
    setSelectedPostId(null);
    showToast(`${email} (${methodLabel}) 로그인 완료!`);
  };

  const handleSelectTab = (tab: TabKey) => {
    setSelectedPostId(null);
    setActiveTab(tab);
    if (tab === 'chat') {
      setUnreadChatCount(0);
    }
  };

  const handleSelectPost = (post: RecruitmentPost) => {
    setSelectedPostId(post.id);
  };

  const handleToggleBookmark = (postId: string) => {
    setBookmarkedIds((prev) => {
      const exists = prev.includes(postId);
      showToast(exists ? '관심 공고에서 해제했어요.' : '관심 공고에 저장했어요.');
      return exists ? prev.filter((id) => id !== postId) : [...prev, postId];
    });
  };

  const handleSharePost = (post: RecruitmentPost) => {
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(
        `[인하크루] ${post.title.replace(/\n/g, ' ')} (${post.dDayText})`
      );
    }
    showToast('모집 공고 링크를 클립보드에 복사했어요.');
  };

  const handleApplyToPost = (
    post: RecruitmentPost,
    selectedZone: string,
    selectedRole: string,
    intro: string
  ) => {
    setAppliedPostIds((prev) => (prev.includes(post.id) ? prev : [...prev, post.id]));
    setChatMessages((prev) => [
      ...prev,
      {
        id: `apply-${Date.now()}`,
        sender: 'me',
        text: `[${selectedRole}] 포지션 지원 완료! 선호 미팅 구역: ${selectedZone}${
          intro ? ` · "${intro}"` : ''
        }`,
        time: '방금 전',
      },
    ]);
    showToast(`${post.leaderName}님 팀에 지원서를 보냈어요!`);
  };

  const handlePostCreated = (newPost: RecruitmentPost) => {
    setSelectedCategory('전체');
    setSortBy('최신순');
    setPosts((prev) => [newPost, ...prev.filter((p) => p.id !== newPost.id)]);
    setActiveTab('home');
    setSelectedPostId(null);
    showToast('모집글이 등록되었어요! 추천 팀원 매칭을 시작합니다.');
    void loadPostsFromSupabase('전체', '최신순');
  };

  const handleSendMessage = (text: string) => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'me',
      text,
      time: '방금 전',
    };
    setChatMessages((prev) => [...prev, newMsg]);

    window.setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          id: `reply-${Date.now()}`,
          sender: 'other',
          text: '네 확인했습니다! 시간표 맞춰서 그때 뵙고 역할 분담표 같이 작성해요 😊',
          time: '방금 전',
        },
      ]);
    }, 650);
  };

  const handleConfirmMeeting = (timeLabel: string, placeLabel: string) => {
    setChatMessages((prev) => [
      ...prev,
      {
        id: `meet-${Date.now()}`,
        sender: 'me',
        text: `${timeLabel} 킥오프 미팅 확정 제안`,
        time: '방금 전',
        meetingProposal: {
          timeLabel: `${timeLabel} 킥오프 미팅`,
          placeLabel,
        },
      },
    ]);
    showToast(`${timeLabel} (${placeLabel}) 미팅 제안을 보냈어요!`);
  };

  const handleSelectZone = (zoneId: string, zoneTitle: string) => {
    setSelectedZoneId(zoneId);
    showToast(`'${zoneTitle}'을 선호 모임존으로 선택했어요.`);
  };

  const handleAddPortfolio = (link: PortfolioLink) => {
    setProfile((prev) => ({
      ...prev,
      portfolios: [link, ...prev.portfolios],
    }));
    showToast('새 포트폴리오 카드가 추가되었어요.');
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setIsAuthenticated(false);
    setSelectedPostId(null);
    setActiveTab('home');
    showToast('로그아웃되었어요.');
  };

  const selectedPost = selectedPostId
    ? posts.find((p) => p.id === selectedPostId) || null
    : null;

  return (
    <PhoneFrame toastMessage={toastMessage}>
      {!isAuthenticated ? (
        <OnboardingScreen onAuthenticated={handleAuthenticated} />
      ) : (
        <>
          {selectedPost ? (
            <RecruitmentDetailScreen
              post={selectedPost}
              isBookmarked={bookmarkedIds.includes(selectedPost.id)}
              hasApplied={appliedPostIds.includes(selectedPost.id)}
              onBack={() => setSelectedPostId(null)}
              onToggleBookmark={handleToggleBookmark}
              onShare={handleSharePost}
              onApply={handleApplyToPost}
              onGoToChat={() => {
                setSelectedPostId(null);
                setActiveTab('chat');
                setUnreadChatCount(0);
              }}
            />
          ) : activeTab === 'home' ? (
            <HomeFeedScreen
              posts={posts}
              isLoading={isLoadingPosts}
              selectedCategory={selectedCategory}
              sortBy={sortBy}
              onChangeCategory={setSelectedCategory}
              onChangeSortBy={setSortBy}
              onSelectPost={handleSelectPost}
              onGoToCreate={() => setActiveTab('create')}
            />
          ) : activeTab === 'zones' ? (
            <MeetingZonesScreen
              selectedZoneId={selectedZoneId}
              onSelectZone={handleSelectZone}
            />
          ) : activeTab === 'create' ? (
            <CreatePostScreen
              leaderName={profile.name}
              leaderDept={profile.department}
              onClose={() => setActiveTab('home')}
              onSaveDraft={() => showToast('작성 중인 모집글을 임시저장했어요.')}
              onCreated={handlePostCreated}
            />
          ) : activeTab === 'chat' ? (
            <ChatSchedulerScreen
              messages={chatMessages}
              onBack={() => setActiveTab('home')}
              onSendMessage={handleSendMessage}
              onConfirmMeeting={handleConfirmMeeting}
            />
          ) : (
            <ProfileScreen
              profile={profile}
              authEmail={authEmail}
              onAddPortfolio={handleAddPortfolio}
              onSyncTimetable={() =>
                showToast('2026-2학기 인하공전 공강 시간표 동기화를 완료했어요.')
              }
              onSignOut={() => void handleSignOut()}
              onNotify={showToast}
            />
          )}

          <BottomNav
            activeTab={selectedPost ? 'home' : activeTab}
            onSelectTab={handleSelectTab}
            unreadChatCount={unreadChatCount}
          />
        </>
      )}
    </PhoneFrame>
  );
}
