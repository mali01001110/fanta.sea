/**
 * Reference-counted page scroll lock. Overlapping overlays (e.g. a modal opening
 * while another is still animating out) can each lock/unlock without leaking
 * `overflow: hidden` onto the body.
 */
let locks = 0;

export function lockScroll(): () => void {
  locks += 1;
  if (locks === 1) document.body.style.overflow = 'hidden';
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks = Math.max(0, locks - 1);
    if (locks === 0) document.body.style.overflow = '';
  };
}
