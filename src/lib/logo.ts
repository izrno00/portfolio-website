// The IZ monogram (variant A), drawn on a 24×24 grid so that at its 24px header/footer size every
// horizontal and vertical edge lands on a whole pixel. Strokes are 4 wide; the Z's diagonal runs
// 12 across and 16 down (a 3-4-5 triangle), so it is exactly 4 thick too. The top of the I is cut
// at the same angle. public/favicon.svg and public/favicon.ico are drawn from these same paths.
export const logo = {
  i: { viewBox: '0 0 4 24', d: 'M0 5.333 4 0 4 24 0 24Z' },
  z: { viewBox: '7 0 17 24', d: 'M7 0 24 0 24 4 12 20 24 20 24 24 7 24 7 20 19 4 7 4Z' },
  viewBox: '0 0 24 24',
};
