import React from 'react';

import HeaderContents from './HeaderContents';
import AboutContents from './AboutContents';
import ConceptContents from './ConceptContents';
import SangSaengFlowAnimation from './SangSaengFlowAnimation'; // 새로운 컴포넌트 임포트
import UsageContents from './UsageContents';

const HomeFeature: React.FC = () => {
  return (
    <>
      <HeaderContents />
      <AboutContents />
      <ConceptContents />
      <SangSaengFlowAnimation /> {/* 상생 흐름 애니메이션 추가 */}
      <UsageContents />
    </>
  );
};

export default HomeFeature;
