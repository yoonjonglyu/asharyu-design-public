import { registerWebComponent } from '../../core/createWebComponent';
import { FieldProps, FieldSpec } from './field.spec';

export type { FieldProps };
export { FieldSpec };

/**
 * W3C 표준 Custom Element (<ash-field>) 등록
 * HTML에서 `<ash-field label="이름" required><input /></ash-field>` 형태로 사용 가능합니다.
 */
export const AshField = registerWebComponent(FieldSpec);

/**
 * Field 컴포넌트: 라벨, 필수점, 에러/도움말 메시지 및 글자 수 카운터를 총괄하는 서식 레이아웃 컨테이너입니다.
 * Input, Textarea, Select 등 모든 폼 입력 컨트롤과 결합하여 완벽한 서식을 구성합니다.
 */
export const Field: JSX.Component<FieldProps> = (props) => {
  return FieldSpec.render(props, {}, {
    element: null,
    props,
    state: {},
    setState: () => {},
    emit: () => {},
  });
};

export default Field;
