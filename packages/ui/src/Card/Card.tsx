import { ArrowUpIcon } from '@slurp-ui/icons';
import { cx } from '@slurp-ui/utils';
import type { CSSProperties, ElementType, ReactNode } from 'react';

import { useAnimationRoot } from '../internal/animation';
import { Cells } from '../internal/cells';
import { useCss, useParts, useThemeProps } from '../internal/styled';
import { onColor } from '../lib/color';
import type { PartsProps, PolymorphicProps } from '../lib/polymorphic';

export interface CardOwnProps extends PartsProps<
  'media' | 'badge' | 'text' | 'title' | 'description' | 'value'
> {
  title: ReactNode;
  description?: ReactNode;
  /** A value in its own cell ("9.1", "24"). Without it, a card that can be opened shows an arrow there. */
  value?: ReactNode;
  /** Small, above the value ("da"). */
  valuePrefix?: ReactNode;
  /** Pill on the media cell ("−15%"). */
  badge?: ReactNode;
  /** Tint (any hex); default the accent. */
  color?: string;
  /** The media of the large cell (illustration, photo), decorative. Without it, cells drawn from the title. */
  media?: ReactNode;
  /** `contain` (default) centres the media whole, `cover` fills the cell with it (a photo). */
  mediaFit?: 'contain' | 'cover';
  /** Renders a link. */
  href?: string;
}

export type CardProps<E extends ElementType = 'a'> = PolymorphicProps<E, CardOwnProps>;

/**
 * Three cells side by side, in the tones of one colour: the media, the text and the value (or an arrow). They draw
 * together on hover and on press, and part when the card expands into its detail. A link with `href`, a button with
 * `onClick`.
 */
export function Card<E extends ElementType = 'a'>(props: CardProps<E>) {
  const {
    as,
    css,
    className,
    title,
    description,
    value,
    valuePrefix,
    badge,
    color,
    media,
    mediaFit = 'contain',
    href,
    style,
    parts,
    partProps,
    classNames,
    ...rest
  } = useThemeProps('Card', props as CardProps);
  const Root = (as ?? (href ? 'a' : rest.onClick ? 'button' : 'div')) as ElementType;
  const styled = useCss('Card', 'root', css);
  const { part, style: partsStyle } = useParts('Card', { parts, partProps, classNames });
  const root = useAnimationRoot(rest);
  const vars = {
    ...(color
      ? {
          '--slurp-card-color': color,
          // The ink of the value is known only for a hex colour: any other one gets a soft fill, readable with the text
          // colour of the page.
          ...(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(color)
            ? { '--slurp-card-on': onColor(color) }
            : {
                '--slurp-card-on': 'var(--slurp-fg)',
                '--slurp-card-fill': 'var(--slurp-card-media)',
              }),
          '--slurp-animation-tint': color,
        }
      : null),
    ...style,
  } as CSSProperties;
  const action = value != null || Root !== 'div';
  return (
    <>
      {styled.style}
      {partsStyle}
      <Root
        className={cx('slurp-card', styled.className, className)}
        data-action={action || undefined}
        href={href}
        style={vars}
        {...(Root === 'button' ? { type: 'button' } : null)}
        {...root}
      >
        {part('media', 'span', {
          className: 'slurp-card-media',
          'aria-hidden': true,
          children:
            media != null ? (
              <span className="slurp-card-art" data-fit={mediaFit}>
                {media}
              </span>
            ) : (
              <Cells seed={title} />
            ),
        })}
        {badge != null && part('badge', 'span', { className: 'slurp-card-badge', children: badge })}
        {part('text', 'span', {
          className: 'slurp-card-text',
          children: (
            <>
              {part('title', 'span', { className: 'slurp-card-title', children: title })}
              {description != null &&
                part('description', 'span', {
                  className: 'slurp-card-description',
                  children: description,
                })}
            </>
          ),
        })}
        {action &&
          part('value', 'span', {
            className: 'slurp-card-value',
            children:
              value != null ? (
                <>
                  {valuePrefix != null && <small>{valuePrefix} </small>}
                  {value}
                </>
              ) : (
                <ArrowUpIcon size={20} aria-hidden="true" />
              ),
          })}
      </Root>
    </>
  );
}
