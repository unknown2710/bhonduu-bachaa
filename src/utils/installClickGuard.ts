// Prevents accidental double- or triple-clicks (bouncy mice, sensitive mobile touchscreens,
// or WebView ghost clicks) from firing the same or adjacent buttons multiple times per tap.
let installed = false;

const SAME_BUTTON_COOLDOWN_MS = 380;
const ANY_BUTTON_COOLDOWN_MS = 120;

export function installClickGuard(): void {
  if (installed || typeof document === 'undefined') return;
  installed = true;

  let lastButton: Element | null = null;
  let lastClickAt = 0;

  document.addEventListener(
    'click',
    (event) => {
      if (!event.isTrusted) return;
      const target = event.target;
      if (!(target instanceof Element)) return;

      const button = target.closest('button');
      if (!button || button.hasAttribute('disabled')) return;

      const now = performance.now();
      const elapsed = now - lastClickAt;

      if (elapsed < ANY_BUTTON_COOLDOWN_MS || (button === lastButton && elapsed < SAME_BUTTON_COOLDOWN_MS)) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        return;
      }

      lastButton = button;
      lastClickAt = now;
    },
    true,
  );
}
