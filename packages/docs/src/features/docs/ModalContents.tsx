import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Modal, Button } from 'asharyu-design-react';
import { useI18n } from '../../i18n/I18nContext';
import SpecCodeTabs from '../../components/common/SpecCodeTabs';
import SpecTable, { PropItem } from '../../components/common/SpecTable';

const Container = styled.div`
  max-width: 1040px;
  margin: 0 auto;
  color: var(--asharyu-color-semantic-text);
  font-family: var(--asharyu-font-family-sans);
  padding-bottom: var(--asharyu-spacing-vast);
`;

const Header = styled.header`
  padding: var(--asharyu-spacing-vast) 0 var(--asharyu-spacing-spacious);
  border-bottom: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  margin-bottom: var(--asharyu-spacing-spacious);
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: var(--asharyu-spacing-compact);
  padding: 4px 10px;
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-action-primary);
  border-radius: var(--asharyu-radius-delicate);
  font-size: var(--asharyu-font-semantic-caption);
  font-family: var(--asharyu-font-family-mono);
  color: var(--asharyu-color-semantic-action-primary);
  font-weight: 600;
  margin-bottom: var(--asharyu-spacing-base);
`;

const Title = styled.h1`
  font-size: var(--asharyu-font-semantic-h1);
  font-family: var(--asharyu-font-family-serif);
  font-weight: 700;
  margin: 0 0 var(--asharyu-spacing-moderate) 0;
  line-height: var(--asharyu-font-line-height-tight);

  & span {
    color: var(--asharyu-color-semantic-action-primary);
  }
`;

const Subtitle = styled.p`
  font-size: var(--asharyu-font-semantic-h4);
  color: var(--asharyu-color-semantic-info-primary);
  line-height: var(--asharyu-font-line-height-relaxed);
  margin: 0;
  font-weight: 400;
  word-break: keep-all;
`;

const Section = styled.section`
  margin-bottom: var(--asharyu-spacing-vast);
`;

const SectionTitle = styled.h2`
  font-size: var(--asharyu-font-semantic-h2);
  font-family: var(--asharyu-font-family-serif);
  font-weight: 600;
  margin: 0 0 var(--asharyu-spacing-base) 0;
  display: flex;
  align-items: center;
  gap: var(--asharyu-spacing-compact);
`;

const SectionDesc = styled.p`
  font-size: var(--asharyu-font-semantic-body1);
  color: var(--asharyu-color-semantic-info-primary);
  line-height: var(--asharyu-font-line-height-normal);
  margin: 0 0 var(--asharyu-spacing-void) 0;
  word-break: keep-all;
`;

const DemoSurface = styled.div`
  padding: var(--asharyu-spacing-spacious);
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  display: flex;
  align-items: center;
  gap: var(--asharyu-spacing-base);
  margin-bottom: var(--asharyu-spacing-void);
  flex-wrap: wrap;
`;

const modalPropsList: PropItem[] = [
  {
    name: 'isOpen',
    type: 'boolean',
    defaultValue: 'false',
    required: true,
    description: '모달 다이얼로그의 표시 여부를 제어합니다.',
  },
  {
    name: 'title',
    type: 'string',
    defaultValue: '-',
    description: '모달 상단 헤더에 표기되는 Batang Serif 제목입니다.',
  },
  {
    name: 'onClose',
    type: '() => void',
    defaultValue: '-',
    description: 'ESC 키 입력, 배경 오버레이 클릭, ✕ 닫기 버튼 클릭 시 호출되는 콜백입니다.',
  },
  {
    name: 'footer',
    type: 'ReactNode',
    defaultValue: '-',
    description: '모달 하단 확인/취소 액션 버튼 슬롯입니다.',
  },
  {
    name: 'isDanger',
    type: 'boolean',
    defaultValue: 'false',
    description: '화(火)의 연적색 기운을 띤 경고/삭제 확인 다이얼로그 모드로 전환합니다.',
  },
  {
    name: 'closeOnEsc',
    type: 'boolean',
    defaultValue: 'true',
    description: 'ESC 키를 눌렀을 때 모달을 자동으로 닫을지 여부입니다.',
  },
  {
    name: 'closeOnOverlayClick',
    type: 'boolean',
    defaultValue: 'true',
    description: '반투명 딤(Backdrop) 영역을 클릭했을 때 모달을 닫을지 여부입니다.',
  },
];

const reactCodeSnippet = `import React, { useState } from 'react';
import { Modal, Button } from 'asharyu-design-react';

export const MyModalExample = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDangerOpen, setIsDangerOpen] = useState(false);

  return (
    <>
      <Button variant="primary" onClick={() => setIsOpen(true)}>
        기본 모달 열기
      </Button>
      <Button variant="danger" onClick={() => setIsDangerOpen(true)}>
        경고 모달 열기
      </Button>

      {/* 1. 표준 한지 모달 */}
      <Modal
        isOpen={isOpen}
        title="화폭의 서약 (Asharyu Agreement)"
        onClose={() => setIsOpen(false)}
        footer={
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>취소</Button>
            <Button variant="wood" onClick={() => setIsOpen(false)}>동의 및 서명</Button>
          </div>
        }
      >
        <p>수묵화의 농담과 0.5px 예리한 묵선을 기반으로 디지털 인터페이스의 기운생동을 보존합니다.</p>
      </Modal>

      {/* 2. 연적색 경고 모달 */}
      <Modal
        isOpen={isDangerOpen}
        isDanger
        title="화(火)의 결단 — 데이터 영구 삭제"
        onClose={() => setIsDangerOpen(false)}
        footer={
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={() => setIsDangerOpen(false)}>머무름</Button>
            <Button variant="danger" onClick={() => setIsDangerOpen(false)}>영구 삭제</Button>
          </div>
        }
      >
        <p>되돌릴 수 없는 상극(相剋)의 결단입니다. 계속 진행하시겠습니까?</p>
      </Modal>
    </>
  );
};`;

const webComponentCodeSnippet = `<!-- 1. 스크립트 및 스타일 로드 -->
<script type="module" src="asharyu-design-web/dist/index.es.js"></script>
<link rel="stylesheet" href="asharyu-design-web/dist/asharyu-design-web.css" />

<!-- 2. W3C Custom Element 선언적 사용 -->
<ash-modal
  id="myModal"
  title="수묵화 규격 다이얼로그"
  close-on-esc="true"
>
  <p>극묵(guk-muk)의 깊은 그림자와 backdrop-filter blur(8px)를 제공합니다.</p>
</ash-modal>

<script>
  const modal = document.querySelector('#myModal');
  // 열기 / 닫기
  modal.setAttribute('is-open', 'true');
  modal.addEventListener('close', (e) => {
    console.log('Modal closed reason:', e.detail.reason);
    modal.removeAttribute('is-open');
  });
</script>`;

const specCodeSnippet = `import { ComponentSpec } from 'asharyu-design-web';

export const ModalSpec: ComponentSpec<ModalProps, ModalState> = {
  name: 'ash-modal',
  defaultProps: {
    isOpen: false,
    isDanger: false,
    closeOnEsc: true,
    closeOnOverlayClick: true,
  },
  lifecycle: {
    onMount: (ctx) => {
      // ESC 키 감지 및 body 스크롤 방지 잠금
    },
    onDestroy: () => {
      // body 스크롤 복원
    },
  },
  render: (props, _state, ctx) => {
    if (!props.isOpen) return null;
    return (
      <div className="ash-modal-root" role="dialog" aria-modal="true">
        <div className="ash-modal-backdrop" onClick={...} />
        <div className="ash-modal-container">...</div>
      </div>
    );
  },
};`;

const ModalContents: React.FC = () => {
  const { t } = useI18n();
  const [isNormalOpen, setIsNormalOpen] = useState(false);
  const [isDangerOpen, setIsDangerOpen] = useState(false);

  return (
    <Container>
      <Header>
        <Badge>{t.componentShowcase.badge} • MODAL SPEC</Badge>
        <Title>
          {t.componentShowcase.modalTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.modalSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <Button variant="primary" onClick={() => setIsNormalOpen(true)}>
            {t.componentShowcase.openModalBtn}
          </Button>
          <Button variant="danger" onClick={() => setIsDangerOpen(true)}>
            화(火) {t.componentShowcase.openModalBtn}
          </Button>
        </DemoSurface>

        {/* Normal Modal */}
        <Modal
          isOpen={isNormalOpen}
          title={t.componentShowcase.modalSampleTitle}
          onClose={() => setIsNormalOpen(false)}
          footer={
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <Button variant="ghost" onClick={() => setIsNormalOpen(false)}>
                {t.componentShowcase.closeModalBtn}
              </Button>
              <Button variant="wood" onClick={() => setIsNormalOpen(false)}>
                {t.componentShowcase.confirmBtn}
              </Button>
            </div>
          }
        >
          <p style={{ margin: '0 0 12px 0', lineHeight: 1.6 }}>
            {t.componentShowcase.modalSampleText}
          </p>
          <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.75 }}>
            (ESC: {t.componentShowcase.closeModalBtn})
          </p>
        </Modal>

        {/* Danger Modal */}
        <Modal
          isOpen={isDangerOpen}
          isDanger
          title="화(火)의 결단 — 되돌릴 수 없는 삭제"
          onClose={() => setIsDangerOpen(false)}
          footer={
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <Button variant="secondary" onClick={() => setIsDangerOpen(false)}>
                {t.componentShowcase.cancelBtn}
              </Button>
              <Button variant="danger" onClick={() => setIsDangerOpen(false)}>
                {t.componentShowcase.confirmBtn}
              </Button>
            </div>
          }
        >
          <p style={{ margin: 0, lineHeight: 1.6 }}>
            오행의 상극(相剋) 중 화(火)의 결단에 속하는 위험 작업입니다. 해당 데이터를 정말 영구 파기하시겠습니까?
          </p>
        </Modal>
      </Section>

      {/* 2. Code Comparison Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionCodeDesc}
        </SectionDesc>
        <SpecCodeTabs
          componentName="Modal"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionPropsDesc}
        </SectionDesc>
        <SpecTable items={modalPropsList} />
      </Section>
    </Container>
  );
};

export default ModalContents;
