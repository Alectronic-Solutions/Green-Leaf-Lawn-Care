'use client';

import { type CSSProperties, type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import styles from './DemoChat.module.css';

/*
  The AI chat. Answers come from one shared Cloudflare Worker, which holds the limits and the off
  switch and reads this site's facts from public/chat-profile.json. This file only shows the
  conversation. Nothing is saved: closing the tab ends it.
*/
const CHAT_URL = `${process.env.NEXT_PUBLIC_CHAT_URL || 'https://demo-chat-preview.alecit-b101.workers.dev'}/chat`;

type Message = { role: 'user' | 'assistant' | 'error'; content: string };

export type DemoChatProps = {
  /** This site's key in the Worker. */
  site: string;
  /** Shown in the panel heading: "Ask ..." */
  name: string;
  /** What the assistant is and cannot do. */
  note: string;
  greeting: string;
  starters: string[];
  /** Folder the site is served from, without a trailing slash. */
  base?: string;
  /** Page paths the assistant may link to, and what to call them. */
  pages: Record<string, string>;
  /** The --chat-* colour, font and corner variables. */
  theme: Record<`--chat-${string}`, string>;
};

const isPhone = () => window.matchMedia('(max-width: 767px)').matches;

export function DemoChat({ site, name, note, greeting, starters, base = '', pages, theme }: DemoChatProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ role: 'assistant', content: greeting }]);
  const [draft, setDraft] = useState('');
  const [waiting, setWaiting] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  // Phones get a full-screen modal. Bigger screens get a corner panel beside a page that still works.
  function openChat() {
    const el = dialog.current;
    if (!el || el.open) return;
    if (isPhone()) {
      el.showModal();
      // The heading, not the field, so the keyboard does not cover the conversation.
      title.current?.focus();
    } else {
      el.show();
      input.current?.focus();
    }
    setOpen(true);
  }

  // On phones the page behind stays put, and the panel is as tall as the room above the keyboard.
  useEffect(() => {
    const el = dialog.current;
    if (!open || !el || !isPhone()) return;
    const view = window.visualViewport;
    const fit = () => {
      if (!view) return;
      el.style.height = `${view.height}px`;
      el.style.top = `${view.offsetTop}px`;
    };
    fit();
    document.documentElement.style.overflow = 'hidden';
    view?.addEventListener('resize', fit);
    view?.addEventListener('scroll', fit);
    return () => {
      document.documentElement.style.overflow = '';
      el.style.height = '';
      el.style.top = '';
      view?.removeEventListener('resize', fit);
      view?.removeEventListener('scroll', fit);
    };
  }, [open]);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, waiting, open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || waiting) return;
    const next: Message[] = [...messages, { role: 'user', content }];
    setMessages(next);
    setDraft('');
    setWaiting(true);
    let answer: Message;
    try {
      const response = await fetch(CHAT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ site, messages: next.filter((m) => m.role !== 'error').slice(-8) }),
        signal: AbortSignal.timeout(20_000),
      });
      const body: { reply?: string; error?: string } = await response.json();
      answer = body.reply
        ? { role: 'assistant', content: body.reply }
        : { role: 'error', content: body.error || 'I could not answer just now. Please try again in a moment.' };
    } catch {
      answer = { role: 'error', content: 'The chat could not connect. Check your connection and try again.' };
    }
    setMessages([...next, answer]);
    setWaiting(false);
  }

  // Replies are plain text. Known pages, phone numbers and the maker's address become links.
  // "the /services/ page" is swapped whole, because the link's own words already say "the Services page".
  function withLinks(text: string): ReactNode[] {
    return text
      .split(/((?:\b(?:the|our) )?\/(?:#[a-z][a-z0-9-]*|[a-z][a-z0-9/-]*)(?: (?:page|section)\b)?|\(\d{3}\) \d{3}-\d{4}|(?:https?:\/\/)?(?:www\.)?alectronicsolutions\.com\/?)/gi)
      .map((part, i) => {
        if (i % 2 === 0) return part;
        if (part.startsWith('(')) return <a key={i} href={`tel:+1${part.replace(/\D/g, '')}`}>{part}</a>;
        if (part.toLowerCase().includes('alectronicsolutions')) return <a key={i} href="https://alectronicsolutions.com">alectronicsolutions.com</a>;
        const path = (part.match(/\/\S*/)?.[0] ?? '').replace(/\/$/, '');
        // No trailing slash: every host then finds the page, whether it is stored as faq.html or faq/index.html.
        const label = pages[path];
        if (!label) return part;
        return <a key={i} href={`${base}${path}`}>{label}</a>;
      });
  }

  return (
    <aside aria-label="Chat" style={theme as CSSProperties}>
      <button ref={launcher} type="button" className={styles.launcher} hidden={open} onClick={openChat} aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 5h16v11H11l-5 4v-4H4z" />
        </svg>
        <span className={styles.word}>Ask a question</span>
      </button>
      <dialog
        ref={dialog}
        className={styles.panel}
        aria-labelledby="demo-chat-title"
        onClose={() => {
          setOpen(false);
          requestAnimationFrame(() => launcher.current?.focus());
        }}
        onKeyDown={(e) => e.key === 'Escape' && dialog.current?.close()}
      >
        <div className={styles.head}>
          <h2 ref={title} id="demo-chat-title" tabIndex={-1} className={styles.title}>
            Ask {name}
          </h2>
          <button type="button" className={styles.icon} aria-label="Close chat" onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <p className={styles.note}>{note}</p>
        <div ref={log} role="log" aria-label="Conversation" tabIndex={0} className={styles.log}>
          {messages.map((m, i) => (
            <p key={i} className={`${styles.msg} ${m.role === 'user' ? styles.mine : m.role === 'error' ? styles.error : ''}`}>
              <span className={styles.sr}>{m.role === 'user' ? 'You: ' : 'Assistant: '}</span>
              {m.role === 'assistant' ? withLinks(m.content) : m.content}
            </p>
          ))}
          {messages.length === 1 && (
            <ul className={styles.starters}>
              {starters.map((q) => (
                <li key={q}>
                  <button
                    type="button"
                    onClick={() => {
                      void send(q);
                      // This button is about to go, so focus moves on.
                      (isPhone() ? title : input).current?.focus();
                    }}
                  >
                    {q}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {waiting && <p className={styles.wait}>Answering...</p>}
        </div>
        <form
          className={styles.form}
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            void send(draft);
          }}
        >
          <label htmlFor="demo-chat-input" className={styles.sr}>
            Your question
          </label>
          <input
            ref={input}
            id="demo-chat-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={400}
            autoComplete="off"
            enterKeyHint="send"
            placeholder="Type your question"
          />
          <button type="submit" className={styles.send} aria-disabled={waiting || !draft.trim()}>
            Send
          </button>
        </form>
      </dialog>
    </aside>
  );
}
