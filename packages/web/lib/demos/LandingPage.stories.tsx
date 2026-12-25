import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  Navigation,
  NavigationItem,
  Button,
  Badge,
  Card,
  Avatar,
  Divider,
  Switch,
  Slider,
  Radio,
  Checkbox,
  Accordion,
  showToast,
} from '../index';

const meta: Meta = {
  title: 'Demo/2. 아샤류 디자인 (랜딩페이지)',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

export const LandingPageDemo: StoryObj = {
  name: '랜딩페이지 데모 (Landing)',
  render: () => {
    const root = document.createElement('div');
    root.style.cssText = `
      min-height: 100vh;
      background-color: var(--asharyu-color-semantic-background, #FDFAF4);
      color: var(--asharyu-color-ink-deep, #121212);
      font-family: -apple-system, BlinkMacSystemFont, "Pretendard", "Noto Sans KR", sans-serif;
      overflow-x: hidden;
    `;

    const handleExplore = () => {
      showToast({
        title: '아샤류의 묵향에 오신 것을 환영합니다',
        message: '음양오행과 0.5px 묵선의 조화를 스토리북에서 경험해 보세요.',
        variant: 'success',
      });
    };

    const faqItems = [
      {
        id: 'faq-1',
        title: '어떤 프레임워크에서도 사용할 수 있나요?',
        content: '네, Asharyu Web 패키지는 W3C 표준 Custom Elements 규격을 준수하여 React, Vue, Svelte, Next.js는 물론 순수 Vanilla HTML/JS에서도 별도 래퍼 없이 즉시 동작합니다.',
        defaultOpen: true,
      },
      {
        id: 'faq-2',
        title: '0.5px 묵선은 고해상도 디스플레이에서 어떻게 표현되나요?',
        content: '고해상도 Retina/HiDPI 디스플레이의 서브픽셀 렌더링을 정밀하게 활용하여, 흐릿함 없이 먹선 붓끝처럼 극도로 섬세하고 선명한 경계선을 제공합니다.',
      },
      {
        id: 'faq-3',
        title: 'Figma 디자인 토큰과 실시간 연동이 되나요?',
        content: 'W3C DTCG 및 Tokens Studio 표준 포맷을 지원하여, 디자이너의 피그마 변수(Variables)와 엔지니어의 CSS 토큰이 100% 동일한 명명규칙으로 자동 동기화됩니다.',
      },
    ];

    const content = (
      <div>
        {/* 네비게이션 바 */}
        <header style="position: sticky; top: 0; z-index: 100; border-bottom: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-ink-dam, #CCCCCC); background-color: rgba(253, 250, 244, 0.9); backdrop-filter: blur(8px);">
          <div style="max-width: 1200px; margin: 0 auto; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; height: 68px;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <Avatar variant="seal" size="md" name="雅" />
              <span style="font-size: 20px; font-weight: 700; letter-spacing: -0.02em;">
                Asharyu Design System
              </span>
            </div>
            <div style="display: flex; align-items: center; gap: 24px;">
              <Navigation>
                <NavigationItem label="철학" active />
                <NavigationItem label="토큰" />
                <NavigationItem label="컴포넌트" />
                <NavigationItem label="쇼케이스" />
              </Navigation>
              <Button size="sm" variant="primary" onClick={handleExplore}>
                시작하기 →
              </Button>
            </div>
          </div>
        </header>

        {/* 히어로 섹션 */}
        <section style="max-width: 1200px; margin: 0 auto; padding: 90px 24px 70px; text-align: center;">
          <div style="display: inline-block; margin-bottom: 20px;">
            <Badge variant="primary">v2.1.0 음양오행 토큰 & W3C 웹 컴포넌트</Badge>
          </div>
          <h1 style="font-size: 48px; font-weight: 800; line-height: 1.25; margin: 0 0 24px; letter-spacing: -0.03em; color: var(--asharyu-color-ink-deep, #121212);">
            0.5px 예리한 묵선과 한지의 여백,<br />
            현대 웹으로 피어난 수묵·담채화의 미학
          </h1>
          <p style="font-size: 18px; line-height: 1.7; color: var(--asharyu-color-ink-jung, #555555); max-width: 680px; margin: 0 auto 36px;">
            음양오행(陰陽五行)의 균형 잡힌 오간색 배색과 농담(濃淡)의 깊이감.<br />
            프레임워크 제약 없이 어디서나 빛나는 한국적 디지털 디자인 시스템입니다.
          </p>
          <div style="display: flex; gap: 14px; justify-content: center; align-items: center;">
            <Button size="lg" variant="primary" onClick={handleExplore}>
              컴포넌트 체험하기
            </Button>
            <Button size="lg" variant="ghost">
              GitHub 소스코드 ↗
            </Button>
          </div>
        </section>

        {/* 3대 미학 원칙 카드 그리드 */}
        <section style="max-width: 1200px; margin: 0 auto; padding: 40px 24px 80px;">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;">
            <Card style="padding: 32px 28px; background: var(--asharyu-color-paper-white, #FAFAF7);">
              <div style="font-size: 32px; margin-bottom: 16px;">✒️</div>
              <h3 style="font-size: 20px; font-weight: 700; margin: 0 0 10px;">0.5px 예리한 묵선</h3>
              <p style="font-size: 14px; line-height: 1.6; color: var(--asharyu-color-ink-jung, #555555); margin: 0;">
                정보의 경계를 칼끝처럼 분명하게 지어주며, 복잡한 데이터 속에서도 눈의 피로 없이 명쾌한 구조적 안정감을 선사합니다.
              </p>
            </Card>

            <Card style="padding: 32px 28px; background: var(--asharyu-color-paper-white, #FAFAF7);">
              <div style="font-size: 32px; margin-bottom: 16px;">📜</div>
              <h3 style="font-size: 20px; font-weight: 700; margin: 0 0 10px;">한지의 여백 (Void)</h3>
              <p style="font-size: 14px; line-height: 1.6; color: var(--asharyu-color-ink-jung, #555555); margin: 0;">
                임의의 픽셀을 남용하지 않고, 한지가 숨을 쉬듯 조화로운 24px / 16px 여백 토큰으로 요소 사이의 호흡을 만듭니다.
              </p>
            </Card>

            <Card style="padding: 32px 28px; background: var(--asharyu-color-paper-white, #FAFAF7);">
              <div style="font-size: 32px; margin-bottom: 16px;">🌊</div>
              <h3 style="font-size: 20px; font-weight: 700; margin: 0 0 10px;">기운생동 & 잉크 번짐</h3>
              <p style="font-size: 14px; line-height: 1.6; color: var(--asharyu-color-ink-jung, #555555); margin: 0;">
                포커스 시 자연스럽게 번져가는 청록빛(碧)과 보랏빛(紫) 잉크 번짐(Bleed)으로 살아 숨 쉬는 인터랙션을 제공합니다.
              </p>
            </Card>
          </div>
        </section>

        {/* 인터랙티브 쇼케이스 섹션 */}
        <section style="background-color: var(--asharyu-color-paper-aged, #F4F2EC); border-top: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-ink-dam, #CCCCCC); border-bottom: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-ink-dam, #CCCCCC); padding: 70px 24px;">
          <div style="max-width: 1000px; margin: 0 auto;">
            <div style="text-align: center; margin-bottom: 40px;">
              <h2 style="font-size: 32px; font-weight: 700; margin: 0 0 12px;">살아 숨쉬는 수묵 인터랙션</h2>
              <p style="color: var(--asharyu-color-ink-jung, #555555); margin: 0;">컴포넌트들을 직접 조작하며 손끝에 전해지는 묵향을 느껴보십시오.</p>
            </div>

            <Card style="padding: 36px 40px; background: var(--asharyu-color-paper-white, #FAFAF7);">
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 36px;">
                <div style="display: flex; flex-direction: column; gap: 20px;">
                  <span style="font-weight: 600; font-size: 15px;">수묵 농담 조절 (Slider)</span>
                  <Slider value={70} variant="muk" />

                  <span style="font-weight: 600; font-size: 15px; margin-top: 8px;">음양 전환 스위치 (Switch)</span>
                  <div style="display: flex; gap: 24px;">
                    <Switch checked label="양(陽) 모드" />
                    <Switch label="음(陰) 모드" />
                  </div>
                </div>

                <div style="display: flex; flex-direction: column; gap: 20px;">
                  <span style="font-weight: 600; font-size: 15px;">오간색 인장 및 도장 (Avatar)</span>
                  <div style="display: flex; align-items: center; gap: 14px;">
                    <Avatar variant="seal" size="lg" name="墨林" />
                    <Avatar variant="seal" size="md" name="雅" />
                    <Avatar variant="circle" size="md" name="청산" />
                    <Avatar variant="square" size="md" name="백운" />
                  </div>

                  <span style="font-weight: 600; font-size: 15px; margin-top: 8px;">선택 항목 (Radio & Checkbox)</span>
                  <div style="display: flex; gap: 20px;">
                    <Checkbox checked label="담청 동의" />
                    <Radio checked label="심묵 선택" variant="muk" />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* FAQ 아코디언 섹션 */}
        <section style="max-width: 800px; margin: 0 auto; padding: 80px 24px;">
          <h2 style="font-size: 28px; font-weight: 700; text-align: center; margin: 0 0 36px;">자주 묻는 질문</h2>
          <Accordion items={faqItems} multiple={false} />
        </section>

        {/* 푸터 */}
        <footer style="border-top: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-ink-dam, #CCCCCC); background-color: var(--asharyu-color-paper-white, #FAFAF7); padding: 48px 24px 36px;">
          <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <Avatar variant="seal" size="sm" name="雅" />
              <span style="font-size: 14px; font-weight: 600;">Asharyu Design System · 아샤류 디자인</span>
            </div>
            <span style="font-size: 13px; color: var(--asharyu-color-ink-yeon, #8E8E93);">
              © 2026 Asharyu Design System. 음양오행과 수묵·담채화의 미학.
            </span>
          </div>
        </footer>
      </div>
    );

    if (content instanceof Node) {
      root.appendChild(content);
    }

    return root;
  },
};
