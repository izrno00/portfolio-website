import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Without this, tailwind-merge reads our text sizes as colors and drops them
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['hero', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'body', 'small', 'caption'],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
