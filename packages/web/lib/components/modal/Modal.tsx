import { registerWebComponent } from '../../core/createWebComponent';
import { ModalProps, ModalState, ModalSpec } from './modal.spec';

export type { ModalProps, ModalState };
export { ModalSpec };

/**
 * W3C 표준 Custom Element (<ash-modal>) 등록
 * HTML에서 `<ash-modal is-open="true" title="다이얼로그">본문</ash-modal>` 형태로 직접 사용 가능합니다.
 */
export const AshModal = registerWebComponent(ModalSpec);

/**
 * Modal 컴포넌트: Docs의 세련된 딤 배경(blur 8px), 극묵(guk-muk) 그림자 및 헤더/푸터 구조를 구현한 다이얼로그입니다.
 *
 * JSX 함수형 호출 및 <ash-modal> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Modal: JSX.Component<ModalProps> = (props) => {
  return ModalSpec.render(
    props,
    { isOpen: Boolean(props.isOpen) },
    {
      element: null,
      props,
      state: { isOpen: Boolean(props.isOpen) },
      setState: () => {},
      emit: () => {},
    }
  );
};

export default Modal;
