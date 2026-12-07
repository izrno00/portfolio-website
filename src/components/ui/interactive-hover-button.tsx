import type { ComponentProps } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Props extends ComponentProps<'a'> {
  text: string;
  /** White instead of dark, for dark backgrounds */
  inverted?: boolean;
}

const motion = 'transition duration-300 motion-reduce:transition-none';

// Adapted from 21st.dev. The dot grows to fill the button, and the label is swapped for one with an arrow.
// It's all CSS, so use it without a client:* directive and no React reaches the browser.
export function InteractiveHoverButton({ text, inverted, className, ...props }: Props) {
  // Without a link it's a real button, e.g. to submit a form
  const Tag = (props.href ? 'a' : 'button') as 'a';
  return (
    <Tag
      className={cn(
        'group relative inline-grid min-h-11 cursor-pointer items-center justify-items-center overflow-hidden rounded-full border px-6.75 py-3.75 text-small font-medium whitespace-nowrap',
        inverted
          ? 'border-white bg-white text-primary focus-visible:outline-white'
          : 'border-primary bg-primary text-white',
        className,
      )}
      {...props}
    >
      <span className="col-start-1 row-start-1 flex items-center gap-2">
        <span
          aria-hidden="true"
          className={cn('size-2 rounded-full bg-current group-hover:scale-[44]', motion)}
        />
        <span className={cn('group-hover:translate-x-12 group-hover:opacity-0', motion)}>{text}</span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'z-10 col-start-1 row-start-1 flex translate-x-12 items-center gap-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100',
          inverted ? 'text-white' : 'text-primary',
          motion,
        )}
      >
        {text}
        <ArrowRight className="size-4" strokeWidth={1.5} />
      </span>
    </Tag>
  );
}
