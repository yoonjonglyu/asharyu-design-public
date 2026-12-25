import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  Button,
  Badge,
  Tag,
  Card,
  Avatar,
  Divider,
  Progress,
  Loading,
  Alert,
  Switch,
  Input,
  showToast,
} from '../index';

const meta: Meta = {
  title: 'Demo/3. 묵향 관제실 (대시보드)',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

export const DashboardDemo: StoryObj = {
  name: '대시보드 데모 (Dashboard)',
  render: () => {
    const root = document.createElement('div');
    root.style.cssText = `
      min-height: 100vh;
      display: flex;
      background-color: var(--asharyu-color-semantic-background, #FDFAF4);
      color: var(--asharyu-color-ink-deep, #121212);
      font-family: -apple-system, BlinkMacSystemFont, "Pretendard", "Noto Sans KR", sans-serif;
    `;

    const handleActionClick = (taskName: string) => {
      showToast({
        title: '작업 지시 완료',
        message: `'${taskName}' 작업이 정상 실행되었습니다.`,
        variant: 'info',
      });
    };

    const recentActivities = [
      {
        time: '14:28:10',
        event: '추사 김정희 『세한도』 디지털 원본 보존 처리 완료',
        status: '완료',
        badgeVariant: 'success' as const,
        seal: '秋',
        admin: '완당연구관',
      },
      {
        time: '13:54:02',
        event: '인왕제색도 고해상도 수묵 묵선 서브픽셀 렌더링 검증',
        status: '완료',
        badgeVariant: 'success' as const,
        seal: '謙',
        admin: '겸재보존관',
      },
      {
        time: '12:15:40',
        event: '동양화 춘계 공모전 서버 트래픽 급증에 따른 기운 분산',
        status: '주의',
        badgeVariant: 'warning' as const,
        seal: '墨',
        admin: '시스템선인',
      },
      {
        time: '10:02:18',
        event: '신규 문인 등록 및 낙관 인장 도장 생성 (52건)',
        status: '완료',
        badgeVariant: 'primary' as const,
        seal: '館',
        admin: '학예사김',
      },
    ];

    const content = (
      <div style="display: flex; width: 100%; min-height: 100vh;">
        {/* 좌측 사이드바 */}
        <aside style="width: 250px; background-color: var(--asharyu-color-paper-white, #FAFAF7); border-right: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-ink-dam, #CCCCCC); display: flex; flex-direction: column; justify-content: space-between; flex-shrink: 0;">
          <div>
            {/* 로고 헤더 */}
            <div style="padding: 24px; display: flex; align-items: center; gap: 12px; border-bottom: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-ink-dam, #CCCCCC);">
              <Avatar variant="seal" size="md" name="墨" />
              <div>
                <div style="font-weight: 700; font-size: 16px;">묵향(墨香) 관제실</div>
                <div style="font-size: 11px; color: var(--asharyu-color-ink-yeon, #8E8E93);">Asharyu Dashboard</div>
              </div>
            </div>

            {/* 사이드바 메뉴 */}
            <nav style="padding: 16px 12px; display: flex; flex-direction: column; gap: 4px;">
              <a
                href="#dashboard"
                style="display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 4px; background: rgba(27, 101, 164, 0.08); color: var(--asharyu-color-wood-core, #1B65A4); font-weight: 600; font-size: 14px; text-decoration: none;"
              >
                📊 관제 대시보드
              </a>
              <a
                href="#artworks"
                style="display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 4px; color: var(--asharyu-color-ink-jung, #555555); font-size: 14px; text-decoration: none;"
              >
                🖼️ 서화 자산 수집
              </a>
              <a
                href="#ink"
                style="display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 4px; color: var(--asharyu-color-ink-jung, #555555); font-size: 14px; text-decoration: none;"
              >
                💧 먹물 소모 분석
              </a>
              <a
                href="#settings"
                style="display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 4px; color: var(--asharyu-color-ink-jung, #555555); font-size: 14px; text-decoration: none;"
              >
                ⚙️ 오행 환경 설정
              </a>
            </nav>
          </div>

          {/* 사이드바 하단 프로필 */}
          <div style="padding: 20px; border-top: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-ink-dam, #CCCCCC); display: flex; align-items: center; gap: 12px;">
            <Avatar variant="seal" size="md" name="館" />
            <div style="flex: 1; overflow: hidden;">
              <div style="font-weight: 600; font-size: 13px;">총괄 도제관</div>
              <div style="font-size: 11px; color: var(--asharyu-color-ink-yeon, #8E8E93);">demo@example.org</div>
            </div>
          </div>
        </aside>

        {/* 우측 메인 대시보드 영역 */}
        <div style="flex: 1; display: flex; flex-direction: column; overflow-y: auto;">
          {/* 상단 툴바 */}
          <header style="height: 64px; padding: 0 32px; background-color: var(--asharyu-color-paper-white, #FAFAF7); border-bottom: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-ink-dam, #CCCCCC); display: flex; align-items: center; justify-content: space-between;">
            <div style="display: flex; align-items: center; gap: 16px;">
              <h2 style="font-size: 18px; font-weight: 700; margin: 0;">실시간 기운 관제</h2>
              <Tag variant="success">● 오행 조화 정상</Tag>
            </div>

            <div style="display: flex; align-items: center; gap: 20px;">
              <div style="width: 240px;">
                <Input size="sm" prefix="🔍" placeholder="지표/서화 검색..." clearable />
              </div>
              <Divider orientation="vertical" />
              <Switch size="sm" label="야간 묵향" />
            </div>
          </header>

          {/* 메인 콘텐츠 바디 */}
          <main style="padding: 32px; display: flex; flex-direction: column; gap: 28px;">
            {/* 상단 알림 배너 */}
            <Alert
              variant="info"
              title="춘계 서화전 트래픽 분산 시스템 가동 중"
              message="현재 동시 접속 문인이 평시 대비 140% 증가하여 오행 부하 분산 노드가 자동 활성화되었습니다."
            />

            {/* 핵심 KPI 지표 카드 4종 */}
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px;">
              <Card style="padding: 20px; background: var(--asharyu-color-paper-white, #FAFAF7);">
                <div style="font-size: 12px; color: var(--asharyu-color-ink-yeon, #8E8E93); margin-bottom: 8px;">보존 서화 총계</div>
                <div style="font-size: 28px; font-weight: 800; margin-bottom: 8px;">1,428<span style="font-size: 16px; font-weight: 500;"> 점</span></div>
                <div style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: #16A34A;">
                  <span>▲ 12.4%</span>
                  <span style="color: var(--asharyu-color-ink-yeon, #8E8E93);">전월 대비</span>
                </div>
              </Card>

              <Card style="padding: 20px; background: var(--asharyu-color-paper-white, #FAFAF7);">
                <div style="font-size: 12px; color: var(--asharyu-color-ink-yeon, #8E8E93); margin-bottom: 8px;">먹물 소모량 (농담 지수)</div>
                <div style="font-size: 28px; font-weight: 800; margin-bottom: 8px;">78<span style="font-size: 16px; font-weight: 500;">%</span></div>
                <Progress value={78} variant="primary" style="margin-top: 6px;" />
              </Card>

              <Card style="padding: 20px; background: var(--asharyu-color-paper-white, #FAFAF7);">
                <div style="font-size: 12px; color: var(--asharyu-color-ink-yeon, #8E8E93); margin-bottom: 8px;">동시 접속 문인</div>
                <div style="font-size: 28px; font-weight: 800; margin-bottom: 8px;">342<span style="font-size: 16px; font-weight: 500;"> 명</span></div>
                <div style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: #2563EB;">
                  <span>● 실시간 활성</span>
                </div>
              </Card>

              <Card style="padding: 20px; background: var(--asharyu-color-paper-white, #FAFAF7);">
                <div style="font-size: 12px; color: var(--asharyu-color-ink-yeon, #8E8E93); margin-bottom: 8px;">기운생동 안정도</div>
                <div style="font-size: 28px; font-weight: 800; margin-bottom: 8px;">99.9<span style="font-size: 16px; font-weight: 500;">%</span></div>
                <div style="font-size: 12px; color: #16A34A;">AAA 무결성 유지</div>
              </Card>
            </div>

            {/* 중단 상세 분석 패널 */}
            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
              {/* 화풍별 보존 비율 카드 */}
              <Card style="padding: 24px; background: var(--asharyu-color-paper-white, #FAFAF7);">
                <h3 style="font-size: 16px; font-weight: 700; margin: 0 0 20px;">화풍(畵風)별 자산 점유율</h3>
                <div style="display: flex; flex-direction: column; gap: 16px;">
                  <div>
                    <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 6px;">
                      <span>산수화 (자연의 숨결)</span>
                      <span style="font-weight: 600;">45% (642점)</span>
                    </div>
                    <Progress value={45} variant="primary" />
                  </div>
                  <div>
                    <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 6px;">
                      <span>사군자 (지조와 절개)</span>
                      <span style="font-weight: 600;">30% (428점)</span>
                    </div>
                    <Progress value={30} variant="secondary" />
                  </div>
                  <div>
                    <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 6px;">
                      <span>문인화 (시와 묵향)</span>
                      <span style="font-weight: 600;">25% (358점)</span>
                    </div>
                    <Progress value={25} variant="neutral" />
                  </div>
                </div>
              </Card>

              {/* 실시간 렌더링 상태 */}
              <Card style="padding: 24px; background: var(--asharyu-color-paper-white, #FAFAF7); display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                  <h3 style="font-size: 16px; font-weight: 700; margin: 0 0 16px;">수묵 엔진 상태</h3>
                  <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 16px;">
                    <Loading type="yinyang" size="medium" />
                    <div>
                      <div style="font-size: 14px; font-weight: 600;">음양 동기화 가동 중</div>
                      <div style="font-size: 12px; color: var(--asharyu-color-ink-yeon, #8E8E93);">0.5px 묵선 쉐이더 활성</div>
                    </div>
                  </div>
                  <p style="font-size: 13px; color: var(--asharyu-color-ink-jung, #555555); margin: 0; line-height: 1.5;">
                    서브픽셀 앤티앨리어싱 및 한지 흡수 필터가 정상 구동되고 있습니다.
                  </p>
                </div>
                <Button size="sm" variant="ghost" onClick={() => handleActionClick('엔진 최적화')}>
                  엔진 재동기화
                </Button>
              </Card>
            </div>

            {/* 최근 보존 활동 테이블 */}
            <Card style="padding: 24px; background: var(--asharyu-color-paper-white, #FAFAF7);">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px;">
                <h3 style="font-size: 16px; font-weight: 700; margin: 0;">최근 서화 보존 활동 로그</h3>
                <Button size="sm" variant="ghost" onClick={() => handleActionClick('로그 내보내기')}>
                  전체 기록 보기
                </Button>
              </div>

              <div style="display: flex; flex-direction: column; gap: 12px;">
                {recentActivities.map((act, idx) => (
                  <div
                    key={idx}
                    style="display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-ink-dam, #EAE8E3); border-radius: 4px;"
                  >
                    <div style="display: flex; align-items: center; gap: 14px;">
                      <span style="font-size: 12px; color: var(--asharyu-color-ink-yeon, #8E8E93); font-family: monospace;">
                        {act.time}
                      </span>
                      <Badge variant={act.badgeVariant}>{act.status}</Badge>
                      <span style="font-size: 14px; font-weight: 500;">{act.event}</span>
                    </div>

                    <div style="display: flex; align-items: center; gap: 8px;">
                      <Avatar variant="seal" size="sm" name={act.seal} />
                      <span style="font-size: 13px; color: var(--asharyu-color-ink-jung, #555555);">{act.admin}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </main>
        </div>
      </div>
    );

    if (content instanceof Node) {
      root.appendChild(content);
    }

    return root;
  },
};
