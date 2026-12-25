import { registerWebComponent } from '../../core/createWebComponent';
import { TagProps, TagSpec } from './tag.spec';

export type { TagProps };
export { TagSpec };

/**
 * W3C 표준 Custom Element (<ash-tag>) 등록
 * HTML에서 `<ash-tag variant="wood">대나무</ash-tag>` 형태로 직접 사용 가능합니다.
 */
export const AshTag = registerWebComponent(TagSpec);

/**
 * Tag 컴포넌트: 정보의 분류와 흐름을 나타내는 '기운의 흔적'입니다.
 * 예리한 묵선 경계와 삭제 시의 동적 필압 변화가 특징입니다.
 *
 * JSX 함수형 호출 및 <ash-tag> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Tag: JSX.Component<TagProps> = (props) => {
  return TagSpec.render(props, {}, {
    element: null,
    props,
    state: {},
    setState: () => {},
    emit: () => {},
  });
};

export default Tag;
