import { useEffect, useRef } from 'react';

/*
  The chat opens from two plain text links: a small tab docked at the bottom right of the window, and one in
  the footer marked data-ask. This keeps the tab sitting on top of the phone action bar (data-action-bar)
  when there is one, and tucks it away once the footer's own link has come into view.
*/
export function useAskTab(openChat: () => void) {
  const tab = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const open = useRef(openChat);
  useEffect(() => {
    open.current = openChat;
  });

  useEffect(() => {
    let frame = 0;
    const place = () => {
      const el = tab.current;
      if (!el) return;
      const bar = document.querySelector('[data-action-bar]')?.getBoundingClientRect();
      const lift = bar?.height ? Math.max(0, window.innerHeight - bar.top) : 0;
      el.style.setProperty('--lift', `${Math.round(lift)}px`);
      const link = document.querySelector('[data-ask]')?.getBoundingClientRect();
      const away = !!link?.height && link.top < window.innerHeight - lift;
      el.toggleAttribute('data-away', away && !el.matches(':focus-visible'));
      // Keeps a link that a keyboard moves to from stopping underneath the bar or the tab.
      const room = `${Math.round(lift + el.offsetHeight + 12)}px`;
      const root = document.documentElement;
      if (root.style.scrollPaddingBottom !== room) root.style.scrollPaddingBottom = room;
    };
    const soon = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(place);
    };
    // The action bar slides in and out, so follow it until it stops.
    const follow = (event: Event) => {
      if (!(event.target instanceof Element) || !event.target.matches('[data-action-bar]')) return;
      const until = performance.now() + 450;
      const step = () => {
        place();
        if (performance.now() < until) requestAnimationFrame(step);
      };
      step();
    };
    const click = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-ask]') : null;
      if (!link) return;
      opener.current = link;
      open.current();
    };
    // Some bars switch on and off with no slide at all, so watch the bar itself too.
    const bar = document.querySelector('[data-action-bar]');
    const watch = new MutationObserver(soon);
    if (bar) watch.observe(bar, { attributes: true });
    soon();
    window.addEventListener('scroll', soon, { passive: true });
    window.addEventListener('resize', soon);
    document.addEventListener('transitionrun', follow);
    document.addEventListener('click', click);
    document.addEventListener('focusin', soon);
    document.addEventListener('focusout', soon);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      window.removeEventListener('scroll', soon);
      window.removeEventListener('resize', soon);
      document.removeEventListener('transitionrun', follow);
      document.removeEventListener('click', click);
      document.removeEventListener('focusin', soon);
      document.removeEventListener('focusout', soon);
    };
  }, []);

  /** Gives the focus back to whichever link opened the chat. */
  const giveBack = () =>
    requestAnimationFrame(() => {
      const from = opener.current?.isConnected ? opener.current : tab.current;
      opener.current = null;
      from?.focus();
    });

  return { tab, giveBack };
}
