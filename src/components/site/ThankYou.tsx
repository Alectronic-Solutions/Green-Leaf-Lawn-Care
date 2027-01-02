'use client';

import { useEffect, useRef } from 'react';
import './thank-you.css';

/*
  What every form on this sample site ends in. Once a form has passed its checks it calls sayThanks(),
  and this window opens. Nothing is sent or saved, and the window says so. It is mounted once, in the layout.
*/
export function sayThanks(form?: HTMLFormElement | null) {
  form?.reset();
  // A moment later, so a form that sits in its own window can close and hand the focus back first.
  setTimeout(() => window.dispatchEvent(new Event('say-thanks')), 60);
}

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/** Plain words for what is wrong with a field, in place of the browser's own bubble. */
function problem(field: Field, label: string) {
  const { type, validity } = field;
  if (!validity.valueMissing) {
    if (type === 'email') return 'Enter an email address like name@example.com.';
    return field.validationMessage;
  }
  if (type === 'radio' || type.startsWith('select')) return 'Choose one.';
  if (type === 'checkbox') return 'Tick this box to go on.';
  if (type === 'email') return 'Enter your email address.';
  if (type === 'tel') return 'Enter your phone number.';
  if (type === 'date') return 'Pick a date.';
  if (/name/.test(field.autocomplete)) return 'Enter your name.';
  return label ? `Fill this in: ${label}.` : 'Fill this in.';
}

/** Shows each problem as text under its field, tied to it for screen readers, and moves to the first one. */
function watchForms() {
  let first: Field | null = null;
  const clear = (field: Field) => {
    const id = field.getAttribute('data-error');
    if (!id) return;
    document.getElementById(id)?.remove();
    const fields = field.type === 'radio' && field.form ? field.form.querySelectorAll<Field>(`[data-error="${id}"]`) : [field];
    fields.forEach((f) => {
      f.removeAttribute('data-error');
      f.removeAttribute('aria-invalid');
      const rest = (f.getAttribute('aria-describedby') ?? '').split(' ').filter((x) => x && x !== id).join(' ');
      if (rest) f.setAttribute('aria-describedby', rest);
      else f.removeAttribute('aria-describedby');
    });
  };
  const onInvalid = (event: Event) => {
    const field = event.target as Field;
    if (!field.form) return;
    event.preventDefault();
    if (!first) {
      first = field;
      queueMicrotask(() => setTimeout(() => {
        first?.focus();
        first = null;
      }));
    }
    const group = field.type === 'radio' ? field.closest('fieldset') : null;
    const id = `${field.id || field.name || 'field'}-problem`.replace(/\s+/g, '-');
    if (field.type === 'radio' && document.getElementById(id)) {
      tie(field, id);
      return;
    }
    clear(field);
    const label = field.labels?.[0];
    const note = document.createElement('p');
    note.id = id;
    note.className = 'field-problem';
    note.textContent = problem(field, (label?.textContent ?? '').replace(/\*|\(.*?\)|required/gi, '').trim());
    const box = group ?? (label && label.parentElement?.contains(field) ? label.parentElement : field.parentElement);
    if (!box) return;
    const look = getComputedStyle(box);
    if (!group && look.display.includes('flex') && look.flexDirection.startsWith('row')) box.after(note);
    else box.append(note);
    tie(field, id);
  };
  const tie = (field: Field, id: string) => {
    field.setAttribute('data-error', id);
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', `${field.getAttribute('aria-describedby') ?? ''} ${id}`.trim());
  };
  const onInput = (event: Event) => {
    const field = event.target as Field;
    if (field.getAttribute?.('data-error') && field.validity?.valid) clear(field);
  };
  // Forms that check themselves mark their bad fields. Move to the first one, the way a browser would.
  const onSubmit = (event: Event) => {
    const form = event.target as HTMLFormElement;
    setTimeout(() => {
      const bad = form.isConnected ? form.querySelector<HTMLElement>('[aria-invalid="true"]') : null;
      if (bad && !form.querySelector('[role="alert"]:focus') && !document.activeElement?.matches('[aria-invalid="true"]')) bad.focus();
    }, 80);
  };
  document.addEventListener('submit', onSubmit);
  document.addEventListener('invalid', onInvalid, true);
  document.addEventListener('input', onInput, true);
  document.addEventListener('change', onInput, true);
  return () => {
    document.removeEventListener('submit', onSubmit);
    document.removeEventListener('invalid', onInvalid, true);
    document.removeEventListener('input', onInput, true);
    document.removeEventListener('change', onInput, true);
  };
}

export default function ThankYou() {
  const box = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const open = () => {
      if (!box.current || box.current.open) return;
      // A real modal: the browser keeps the focus inside, closes it on Escape and gives the focus back after.
      box.current.showModal();
      title.current?.focus();
    };
    // A click on the dimmed page closes it too. Escape and the Close button do the same job for a keyboard.
    const dialog = box.current;
    const outside = (event: MouseEvent) => {
      if (event.target === dialog) dialog?.close();
    };
    window.addEventListener('say-thanks', open);
    dialog?.addEventListener('click', outside);
    const stop = watchForms();
    return () => {
      window.removeEventListener('say-thanks', open);
      dialog?.removeEventListener('click', outside);
      stop();
    };
  }, []);

  // If the button that opened it is gone by now, the page heading takes the focus instead.
  const closed = () =>
    requestAnimationFrame(() => {
      if (document.activeElement && document.activeElement !== document.body) return;
      const heading = document.querySelector<HTMLElement>('main h1');
      heading?.setAttribute('tabindex', '-1');
      heading?.focus({ preventScroll: true });
    });

  return (
    <dialog
      ref={box}
      className="thanks"
      aria-labelledby="thanks-title"
      aria-describedby="thanks-text"
      onClose={closed}
    >
      <div className="thanks-in">
        <div className="thanks-top">
          <h2 ref={title} id="thanks-title" tabIndex={-1}>
            Thank you
          </h2>
          <button type="button" className="thanks-close" onClick={() => box.current?.close()}>
            Close
          </button>
        </div>
        <div id="thanks-text">
          <p className="thanks-lead">If you like this demo, contact Alec.</p>
          <p className="thanks-note">This is a sample site, so nothing you typed was sent or saved.</p>
        </div>
        <p className="thanks-acts">
          <a className="thanks-main" href="sms:+12099207285">
            Text Alec at (209) 920-7285
          </a>
          <a href="mailto:hello@alectronicsolutions.com">Email hello@alectronicsolutions.com</a>
        </p>
      </div>
    </dialog>
  );
}
