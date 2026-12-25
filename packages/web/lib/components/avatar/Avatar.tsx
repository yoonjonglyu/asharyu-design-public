import { registerWebComponent } from '../../core/createWebComponent';
import { AvatarProps, AvatarState, AvatarSpec } from './avatar.spec';

export type { AvatarProps, AvatarState };
export { AvatarSpec };

/**
 * W3C 표준 Custom Element (<ash-avatar>) 등록
 * HTML에서 `<ash-avatar name="추사" variant="seal"></ash-avatar>` 형태로 직접 사용 가능합니다.
 */
export const AshAvatar = registerWebComponent(AvatarSpec);

/**
 * Avatar 컴포넌트: 0.5px 예리한 묵선 테두리와 붉은 인주 낙관(落款) 인장 미학을 담은 아바타입니다.
 *
 * JSX 함수형 호출 및 <ash-avatar> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Avatar: JSX.Component<AvatarProps> = (props) => {
  return AvatarSpec.render(props, { hasError: false }, {
    element: null,
    props,
    state: { hasError: false },
    setState: () => {},
    emit: () => {},
  });
};

export default Avatar;
