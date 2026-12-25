import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  Navigation,
  NavigationItem,
  Button,
  Badge,
  Tag,
  Card,
  Avatar,
  Divider,
  Field,
  Input,
  Select,
  Textarea,
  Checkbox,
  Modal,
  showToast,
} from '../index';

const meta: Meta = {
  title: 'Demo/1. 서화 마당 (게시판)',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

export const BoardDemo: StoryObj = {
  name: '게시판 데모 (Board)',
  render: () => {
    const root = document.createElement('div');
    root.style.cssText = `
      min-height: 100vh;
      background-color: var(--asharyu-color-semantic-background, #FDFAF4);
      color: var(--asharyu-color-ink-deep, #121212);
      font-family: -apple-system, BlinkMacSystemFont, "Pretendard", "Noto Sans KR", sans-serif;
    `;

    let isModalOpen = false;

    const boardPosts = [
      {
        id: 42,
        tag: '공지',
        badgeVariant: 'danger' as const,
        title: '수묵담채화 디지털 갤러리 춘계 서화전 출품 안내',
        author: '관리자',
        seal: '館',
        date: '2026.03.20',
        views: 1240,
        likes: 88,
        comments: 15,
      },
      {
        id: 41,
        tag: '산수화',
        badgeVariant: 'primary' as const,
        title: '인왕제색도(仁王霽色圖)의 비 갠 뒤 짙은 묵선과 운무의 미학적 고찰',
        author: '겸재정선',
        seal: '謙',
        date: '2026.03.18',
        views: 842,
        likes: 54,
        comments: 8,
      },
      {
        id: 40,
        tag: '사군자',
        badgeVariant: 'success' as const,
        title: '눈 속에서 피어난 설중매(雪中梅), 한지의 결을 살리는 담채 기법 강좌',
        author: '매화은사',
        seal: '梅',
        date: '2026.03.15',
        views: 630,
        likes: 42,
        comments: 12,
      },
      {
        id: 39,
        tag: '문인화',
        badgeVariant: 'neutral' as const,
        title: '추사 김정희의 세한도(歲寒圖)에서 배우는 갈필(渴筆)의 여백',
        author: '완당학도',
        seal: '秋',
        date: '2026.03.12',
        views: 512,
        likes: 31,
        comments: 4,
      },
      {
        id: 38,
        tag: '자유',
        badgeVariant: 'neutral' as const,
        title: '초심자를 위한 0.5px 예리한 붓터치와 벼루 먹 갈기 요령',
        author: '수묵비기',
        seal: '墨',
        date: '2026.03.10',
        views: 390,
        likes: 27,
        comments: 6,
      },
    ];

    const openWriteModal = () => {
      isModalOpen = true;
      renderApp();
    };

    const closeWriteModal = () => {
      isModalOpen = false;
      renderApp();
    };

    const handlePostSubmit = () => {
      isModalOpen = false;
      showToast({
        title: '출품 등록 완료',
        message: '서화 마당에 회원님의 소중한 글이 등록되었습니다.',
        variant: 'success',
      });
      renderApp();
    };

    const renderApp = () => {
      root.innerHTML = '';

      const content = (
        <div>
          {/* 상단 글로벌 내비게이션 */}
          <header style="border-bottom: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-ink-dam, #CCCCCC); background-color: var(--asharyu-color-paper-white, #FAFAF7);">
            <div style="max-width: 1140px; margin: 0 auto; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; height: 64px;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <Avatar variant="seal" size="md" name="墨林" />
                <span style="font-size: 18px; font-weight: 700; letter-spacing: -0.02em;">
                  아샤류 · 묵림(墨林) 서화 마당
                </span>
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <Navigation>
                  <NavigationItem label="전체 글" active />
                  <NavigationItem label="인기 서화" />
                  <NavigationItem label="명장 갤러리" />
                </Navigation>
                <Divider orientation="vertical" />
                <Avatar variant="circle" size="sm" name="나" />
              </div>
            </div>
          </header>

          {/* 메인 콘텐츠 영역 */}
          <main style="max-width: 1140px; margin: 0 auto; padding: 40px 24px;">
            {/* 타이틀 및 액션 헤더 */}
            <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 28px; flex-wrap: wrap; gap: 16px;">
              <div>
                <h1 style="font-size: 28px; font-weight: 700; margin: 0 0 8px 0; color: var(--asharyu-color-ink-deep, #121212);">
                  서화 마당
                </h1>
                <p style="margin: 0; color: var(--asharyu-color-ink-jung, #555555); font-size: 14px;">
                  수묵의 깊이와 한지의 여백을 사랑하는 문인들의 담론과 지혜를 나눕니다.
                </p>
              </div>
              <div style="display: flex; gap: 12px;">
                <Button variant="primary" onClick={openWriteModal}>
                  ✍️ 새 글 쓰기
                </Button>
              </div>
            </div>

            {/* 필터 및 검색 바 */}
            <Card style="padding: 16px 20px; margin-bottom: 24px; background: var(--asharyu-color-paper-white, #FAFAF7);">
              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
                <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
                  <Tag variant="primary">전체 (42)</Tag>
                  <Tag variant="neutral">공지 (2)</Tag>
                  <Tag variant="neutral">산수화 (14)</Tag>
                  <Tag variant="neutral">사군자 (11)</Tag>
                  <Tag variant="neutral">문인화 (15)</Tag>
                </div>
                <div style="display: flex; gap: 10px; width: 340px;">
                  <Select
                    size="sm"
                    options={[
                      { label: '제목+내용', value: 'all' },
                      { label: '작성자(호)', value: 'author' },
                    ]}
                    style="width: 110px;"
                  />
                  <Input size="sm" prefix="🔍" placeholder="화두 또는 필명 검색..." clearable />
                </div>
              </div>
            </Card>

            {/* 게시글 목록 카드 */}
            <div style="display: flex; flex-direction: column; gap: 12px;">
              {boardPosts.map((post) => (
                <Card
                  key={post.id}
                  style="padding: 18px 24px; display: flex; align-items: center; justify-content: space-between; transition: transform 150ms ease, box-shadow 150ms ease; cursor: pointer;"
                  className="board-post-card"
                >
                  <div style="display: flex; align-items: center; gap: 18px; flex: 1;">
                    <span style="font-size: 13px; color: var(--asharyu-color-ink-yeon, #8E8E93); min-width: 28px; text-align: center;">
                      {post.id}
                    </span>
                    <Badge variant={post.badgeVariant}>{post.tag}</Badge>
                    <div style="display: flex; flex-direction: column; gap: 4px;">
                      <span style="font-size: 15px; font-weight: 600; color: var(--asharyu-color-ink-deep, #121212);">
                        {post.title}
                      </span>
                      <div style="display: flex; align-items: center; gap: 12px; font-size: 12px; color: var(--asharyu-color-ink-yeon, #8E8E93);">
                        <span style="display: flex; align-items: center; gap: 6px;">
                          <Avatar variant="seal" size="sm" name={post.seal} />
                          {post.author}
                        </span>
                        <span>·</span>
                        <span>{post.date}</span>
                        <span>·</span>
                        <span>조회 {post.views}</span>
                      </div>
                    </div>
                  </div>

                  <div style="display: flex; align-items: center; gap: 16px; font-size: 13px; color: var(--asharyu-color-ink-jung, #555555);">
                    <span title="공감">❤️ {post.likes}</span>
                    <span title="댓글">💬 {post.comments}</span>
                  </div>
                </Card>
              ))}
            </div>

            {/* 페이지네이션 */}
            <div style="display: flex; justify-content: center; align-items: center; gap: 8px; margin-top: 36px;">
              <Button size="sm" variant="ghost" disabled>이전</Button>
              <Button size="sm" variant="primary">1</Button>
              <Button size="sm" variant="ghost">2</Button>
              <Button size="sm" variant="ghost">3</Button>
              <Button size="sm" variant="ghost">다음</Button>
            </div>
          </main>

          {/* 새 글 쓰기 모달 */}
          <Modal
            isOpen={isModalOpen}
            title="새 서화 글 남기기"
            onClose={closeWriteModal}
            onConfirm={handlePostSubmit}
            confirmText="출품 등록"
            cancelText="취소"
          >
            <div style="display: flex; flex-direction: column; gap: 16px; padding: 8px 0;">
              <Field label="화풍 분류" required>
                <Select
                  placeholder="분류를 선택하십시오..."
                  options={[
                    { label: '산수화 (山水畫)', value: 'sansu' },
                    { label: '사군자 (四君子)', value: 'sagunja' },
                    { label: '문인화 (文人畫)', value: 'munin' },
                    { label: '자유 담론', value: 'free' },
                  ]}
                />
              </Field>

              <Field label="글 제목" required helperText="간결하고 울림 있는 화두를 적어주세요.">
                <Input placeholder="제목을 입력하십시오..." clearable />
              </Field>

              <Field label="본문 서술" required count="0 / 500">
                <Textarea
                  rows={5}
                  placeholder="수묵의 농담과 사색의 결을 자유로이 풀어놓으십시오..."
                />
              </Field>

              <Checkbox label="출품작을 명장 갤러리 추천 후보로 등록하는 데 동의합니다." checked />
            </div>
          </Modal>
        </div>
      );

      if (content instanceof Node) {
        root.appendChild(content);
      }
    };

    renderApp();
    return root;
  },
};
