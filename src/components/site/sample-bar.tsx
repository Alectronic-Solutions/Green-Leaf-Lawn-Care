/* The thin sample site bar. No client code: SAMPLE_BAR_JS runs in the head, so a closed bar never flashes back. */
export default function SampleBar() {
  return (
    <aside className="sample-bar" aria-label="About this sample site" data-pagefind-ignore="">
      <p>
        <span className="sb-long">This is a sample site. Yours could look this good.</span>
        <span className="sb-short">Sample site. Want one like it?</span>
      </p>
      <a href="sms:+12099207285">
        <span className="sb-long">Text Alec at (209) 920-7285</span>
        <span className="sb-short">Text Alec</span>
      </a>
      <a className="sb-long" href="https://alectronicsolutions.com/">See what I build</a>
      <button type="button" aria-label="Close the sample site bar">
        <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
          <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
    </aside>
  );
}

export const SAMPLE_BAR_JS =
  `(function () {var root = document.documentElement, key = 'sample-bar', closed = false;try { closed = sessionStorage.getItem(key) === 'closed'; } catch (e) {}root.setAttribute('data-sample-bar', closed ? 'closed' : 'open');document.addEventListener('click', function (e) {var b = e.target.closest && e.target.closest('.sample-bar button');if (!b) return;root.setAttribute('data-sample-bar', 'closed');try { sessionStorage.setItem(key, 'closed'); } catch (err) {}var next = document.querySelector('header a, header button, main');if (next) {if (next.tagName === 'MAIN' && !next.hasAttribute('tabindex')) next.setAttribute('tabindex', '-1');next.focus({ preventScroll: true });}});})();`;
