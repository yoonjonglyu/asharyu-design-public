import React from 'react';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { useI18n } from '../../i18n/I18nContext';

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const Container = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--asharyu-spacing-vast) var(--asharyu-spacing-base);
  background-color: var(--asharyu-color-semantic-background);
  border-top: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  color: var(--asharyu-color-semantic-text);
  overflow: hidden;
  box-sizing: border-box;
  width: 100%;
`;

const Title = styled.h2`
  font-size: var(--asharyu-font-semantic-h2);
  font-family: var(--asharyu-font-family-serif);
  font-weight: 700;
  margin-bottom: var(--asharyu-spacing-compact);
  letter-spacing: -0.02em;
  text-align: center;
`;

const FlowScaleContainer = styled.div`
  width: 100%;
  max-width: 480px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: visible;
  padding: 40px 0;

  @media (max-width: 520px) {
    transform: scale(0.75);
    margin: -30px 0;
  }
  @media (max-width: 380px) {
    transform: scale(0.64);
    margin: -50px 0;
  }
`;

const FlowCircleWrapper = styled.div`
  width: 400px;
  height: 400px;
  border-radius: 50%;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  animation: ${rotate} 40s linear infinite;
  border: var(--asharyu-stroke-weight-sharp) dashed
    var(--asharyu-color-semantic-border-primary);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
const SangGeukLine = styled.svg`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;

const ElementOrb = styled.div<{
  color: string;
  index: number;
  textColor: string;
}>`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: ${props => props.color};
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: var(--asharyu-font-semantic-body2);
  font-weight: 800;
  color: ${props => props.textColor};
  /* 강한 그림자 대신 담채화의 번짐 효과 적용 */
  box-shadow: 0 0 15px ${props => props.color}; /* 오행색이 번지는 bleed 효과 */
  transition: var(
    --asharyu-interaction-flow-sang-saeng
  ); /* 상생 흐름에 맞는 부드러운 전환 */

  /* 원형 배치 로직: 부모를 회전시키고, 자식은 바깥으로 이동 후 다시 회전하여 글자를 똑바로 유지 */
  --angle: calc(var(--index) * (360deg / 5));
  transform: rotate(var(--angle)) translate(200px)
    rotate(calc(-1 * var(--angle)));
`;
const IntersectOrb = styled.div<{ color: string }>`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: ${props => props.color};
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: var(--asharyu-font-semantic-body2);
  font-weight: 400;
  color: var(--asharyu-color-semantic-background);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-background);
  box-shadow: 0 0 8px ${props => props.color};
  z-index: 10;
`;

const elementsData = [
  {
    name: '木',
    var: '--asharyu-color-semantic-action-primary',
    textColor: 'var(--asharyu-color-semantic-text)',
  },
  {
    name: '火',
    var: '--asharyu-color-semantic-danger-primary',
    textColor: 'var(--asharyu-color-semantic-text)',
  },
  {
    name: '土',
    var: '--asharyu-color-semantic-surface-primary',
    textColor: 'var(--asharyu-color-semantic-text)',
  },
  {
    name: '金',
    var: '--asharyu-color-semantic-border-primary',
    textColor: 'var(--asharyu-color-semantic-text)',
  },
  {
    name: '水',
    var: '--asharyu-color-semantic-info-primary',
    textColor: 'var(--asharyu-color-semantic-text)',
  },
];
const intersectPoints = [
  {
    name: '綠',
    color: 'var(--asharyu-color-semantic-status-success-primary)',
    x: 220,
    y: 250,
  }, // 목-토 사이
  {
    name: '黃',
    color: 'var(--asharyu-color-semantic-status-sub-surface-primary)',
    x: 155,
    y: 155,
  }, // 토-수 사이
  {
    name: '紫',
    color: 'var(--asharyu-color-semantic-status-info-active-primary)',
    x: 255,
    y: 200,
  }, // 수-화 사이
  {
    name: '紅',
    color: 'var(--asharyu-color-semantic-status-alert-hover-primary)',
    x: 155,
    y: 225,
  }, // 화-금 사이
  {
    name: '碧',
    color: 'var(--asharyu-color-semantic-status-action-focus-primary)',
    x: 220,
    y: 145,
  }, // 금-목 사이
];

const SangSaengFlowAnimation: React.FC = () => {
  const { t } = useI18n();

  return (
    <Container aria-labelledby="sangsaeng-title">
      <Title id="sangsaeng-title">{t.sangsaeng.title}</Title>
      <p
        style={{
          fontSize: 'var(--asharyu-font-semantic-body2)',
          color: 'var(--asharyu-color-semantic-info-primary)',
          marginBottom: 'var(--asharyu-spacing-spacious)',
          textAlign: 'center',
          wordBreak: 'keep-all',
        }}
      >
        {t.sangsaeng.subtitle}
      </p>

      {/* Screen Reader Only Summary */}
      <div
        style={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          padding: 0,
          margin: '-1px',
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: 0,
        }}
      >
        {t.sangsaeng.srDescription}
      </div>

      <FlowScaleContainer>
        <FlowCircleWrapper aria-hidden="true">
          {/* 상생 오행 궤도 */}
          {elementsData.map((el, index) => (
            <ElementOrb
              key={el.name}
              color={`var(${el.var})`}
              textColor={el.textColor}
              index={index}
              style={{ '--index': index } as React.CSSProperties}
            >
              {el.name}
            </ElementOrb>
          ))}

        {/* 상극의 묵선 (목극토, 화극금, 토극수, 금극목, 수극화) */}
        <SangGeukLine>
          <defs>
            <marker
              id="arrow"
              markerWidth="10"
              markerHeight="10"
              refX="5"
              refY="5"
              orient="auto"
            >
              <path
                d="M0,0 L10,5 L0,10"
                fill="var(--asharyu-color-semantic-danger-primary)"
              />
            </marker>
          </defs>
          {/* 목극토 (360, 210) -> (78, 310) */}
          <line
            x1="360"
            y1="210"
            x2="78"
            y2="310"
            stroke="var(--asharyu-color-semantic-status-success-primary)"
            strokeWidth="1"
            strokeDasharray="4"
            markerEnd="url(#arrow)"
          />

          {/* 토극수 (60, 280) -> (235, 45) */}
          <line
            x1="60"
            y1="280"
            x2="235"
            y2="45"
            stroke="var(--asharyu-color-semantic-status-sub-surface-primary)"
            strokeWidth="1"
            strokeDasharray="4"
            markerEnd="url(#arrow)"
          />

          {/* 수극화 (256, 50) -> (260, 350) */}
          <line
            x1="256"
            y1="50"
            x2="260"
            y2="350"
            stroke="var(--asharyu-color-semantic-status-info-active-primary)"
            strokeWidth="1"
            strokeDasharray="4"
            markerEnd="url(#arrow)"
          />

          {/* 화극금 (240, 350) -> (70, 110) */}
          <line
            x1="240"
            y1="350"
            x2="70"
            y2="110"
            stroke="var(--asharyu-color-semantic-status-alert-hover-primary)"
            strokeWidth="1"
            strokeDasharray="4"
            markerEnd="url(#arrow)"
          />

          {/* 금극목 ( 77 , 90 ) -> (360, 188) */}
          <line
            x1="77"
            y1="90"
            x2="360"
            y2="188"
            stroke="var(--asharyu-color-semantic-status-action-focus-primary)"
            strokeWidth="1"
            strokeDasharray="4"
            markerEnd="url(#arrow)"
          />
        </SangGeukLine>
        {intersectPoints.map((pt, i) => (
          <IntersectOrb
            key={i}
            color={pt.color}
            style={{ left: `${pt.x - 25}px`, top: `${pt.y - 25}px` }}
          >
            {pt.name}
          </IntersectOrb>
        ))}
      </FlowCircleWrapper>
    </FlowScaleContainer>
  </Container>
);
};

export default SangSaengFlowAnimation;
