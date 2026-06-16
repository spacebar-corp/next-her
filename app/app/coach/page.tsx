"use client";

import { useEffect, useRef, useState } from "react";
import {
  getProfile,
  getChat,
  setChat,
  clearChat,
  type ChatMessage,
} from "@/lib/storage";
import { openingMessage, nextTurn } from "@/lib/coach-script";

export default function CoachPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);
  const [placeholder, setPlaceholder] = useState("답을 자유롭게 적어주세요…");
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const profile = getProfile();
    const existing = getChat();
    if (existing.length === 0) {
      const opening: ChatMessage = {
        role: "ai",
        content: openingMessage(profile),
        ts: Date.now(),
      };
      setMessages([opening]);
      setChat([opening]);
    } else {
      setMessages(existing);
    }
  }, []);

  useEffect(() => {
    scrollerRef.current?.scrollTo({
      top: scrollerRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing]);

  function userTurnCount(msgs: ChatMessage[]) {
    return msgs.filter((m) => m.role === "user").length;
  }

  async function send() {
    const text = input.trim();
    if (!text || typing || done) return;

    const profile = getProfile();
    const userMsg: ChatMessage = { role: "user", content: text, ts: Date.now() };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setTyping(true);

    await new Promise((r) => setTimeout(r, 900 + Math.random() * 600));

    const step = userTurnCount(updated) - 1;
    const turn = nextTurn(step, text, profile);
    const aiMsg: ChatMessage = {
      role: "ai",
      content: turn.ai,
      ts: Date.now(),
    };
    const finalMsgs = [...updated, aiMsg];
    setMessages(finalMsgs);
    setChat(finalMsgs);
    setTyping(false);
    if (turn.placeholder) setPlaceholder(turn.placeholder);
    if (turn.done) setDone(true);
  }

  function reset() {
    if (!confirm("대화를 처음부터 다시 시작할까요?")) return;
    clearChat();
    const opening: ChatMessage = {
      role: "ai",
      content: openingMessage(getProfile()),
      ts: Date.now(),
    };
    setMessages([opening]);
    setChat([opening]);
    setDone(false);
    setPlaceholder("답을 자유롭게 적어주세요…");
  }

  return (
    <div className="flex flex-col" style={{ minHeight: "calc(100vh - 88px)" }}>
      <header className="sticky top-0 z-10 backdrop-blur-[14px] bg-[rgba(11,11,15,0.85)] border-b border-[var(--color-border)]">
        <div className="wrap flex items-center justify-between py-3">
          <div>
            <div className="text-[15px] font-bold">AI 창업 코치</div>
            <div className="text-[12px] text-[var(--color-fg-dim)]">
              데모 — 첫 오퍼 진단
            </div>
          </div>
          <button
            onClick={reset}
            className="text-[12px] text-[var(--color-fg-dim)] border border-[var(--color-border)] rounded-full px-2.5 py-1"
          >
            ↻ 초기화
          </button>
        </div>
      </header>

      <div
        ref={scrollerRef}
        className="flex-1 overflow-y-auto wrap py-5"
        style={{ paddingBottom: 24 }}
      >
        <div className="flex flex-col gap-3">
          {messages.map((m, i) =>
            m.role === "ai" ? (
              <AiBubble key={i} text={m.content} />
            ) : (
              <UserBubble key={i} text={m.content} />
            ),
          )}
          {typing && <TypingBubble />}
          {done && (
            <a
              href="/app/apply"
              className="btn btn-primary mt-2 self-stretch"
            >
              무료 진단 신청하기 →
            </a>
          )}
        </div>
      </div>

      <footer
        className="border-t border-[var(--color-border)] bg-[rgba(11,11,15,0.95)] backdrop-blur-[10px] px-4 py-3"
        style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom))" }}
      >
        <div className="wrap flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") send();
            }}
            placeholder={done ? "진단 완료 — 신청하러 가기" : placeholder}
            disabled={done || typing}
            className="flex-1 bg-[var(--color-bg-deep)] border border-[var(--color-border)] rounded-full px-4 py-3 text-[15px] outline-none focus:border-[var(--color-accent)] transition disabled:opacity-50"
          />
          <button
            onClick={send}
            disabled={done || typing || !input.trim()}
            className="bg-[var(--color-fg)] text-black font-bold rounded-full px-5 py-3 text-[14px] disabled:opacity-30"
          >
            보내기
          </button>
        </div>
      </footer>
    </div>
  );
}

function AiBubble({ text }: { text: string }) {
  return (
    <div className="self-start max-w-[88%] bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-2xl rounded-bl-[6px] px-4 py-3 text-[14.5px] leading-[1.6] whitespace-pre-wrap">
      {renderMarkdown(text)}
    </div>
  );
}
function UserBubble({ text }: { text: string }) {
  return (
    <div className="self-end max-w-[88%] bg-[var(--color-accent)] text-[#1a0a04] font-medium rounded-2xl rounded-br-[6px] px-4 py-3 text-[14.5px] leading-[1.55] whitespace-pre-wrap">
      {text}
    </div>
  );
}
function TypingBubble() {
  return (
    <div className="self-start flex gap-1 items-center px-4 py-3 bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-2xl rounded-bl-[6px]">
      <span className="typing-dot" />
      <span className="typing-dot" />
      <span className="typing-dot" />
    </div>
  );
}

function renderMarkdown(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) {
      return (
        <b key={i} className="text-[var(--color-accent-2)]">
          {p.slice(2, -2)}
        </b>
      );
    }
    return <span key={i}>{p}</span>;
  });
}
