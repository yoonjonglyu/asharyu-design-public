import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type CardProps as WebCardProps,
  CardSpec,
} from 'asharyu-design-web';

export type { WebCardProps };
export { CardSpec };

export interface CardProps
  extends Omit<WebCardProps, 'children' | 'media' | 'footer' | 'onClick'>,
    React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  media?: React.ReactNode;
  footer?: React.ReactNode;
  nongdam?: 'dam-muk' | 'jung-muk' | 'nong-muk';
  style?: React.CSSProperties;
}

export const Card = forwardRef<HTMLDivElement, CardProps>((props, ref) => {
  const {
    title,
    subtitle,
    media,
    footer,
    elevation,
    nongdam,
    onClick,
    className,
    style,
    children,
    ...rest
  } = props;

  const currentElevation = elevation || nongdam || CardSpec.defaultProps?.elevation || 'dam-muk';
  const isClickable = Boolean(onClick);

  return (
    <div
      ref={ref}
      className={cx(
        'ash-card',
        `ash-elevation-${currentElevation}`,
        isClickable && 'ash-clickable',
        className
      )}
      style={style}
      onClick={onClick}
      {...rest}
    >
      {media && <div className="ash-card-media">{media}</div>}
      {subtitle && <span className="ash-card-subtitle">{subtitle}</span>}
      {title && <h3 className="ash-card-title">{title}</h3>}
      {children && <div className="ash-card-body">{children}</div>}
      {footer && <div className="ash-card-footer">{footer}</div>}
    </div>
  );
});

Card.displayName = 'Card';
(Card as any).spec = CardSpec;
export default Card;
