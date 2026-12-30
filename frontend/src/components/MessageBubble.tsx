"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Check, Copy, User } from "lucide-react";

export interface Message {
  role: "user" | "assistant";
  content: string;
}

interface MessageBubbleProps {
  message: Message;
}

/* Minimalist Straw Hat + Log Pose badge for archive responses */
function LogPoseBadge() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="#FFC15C" strokeWidth="1.2" />
      <path d="M12 4L13.6 10.6L12 9.5L10.4 10.6L12 4Z" fill="#EE7022" />
      <path d="M12 20L10.4 13.4L12 14.5L13.6 13.4L12 20Z" fill="#FFF4D2" />
      <circle cx="12" cy="12" r="1.4" fill="#FFC15C" />
    </svg>
  );
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!message.content) return;
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  return (
    <div
      className={`group flex w-full gap-3 ${isUser ? "justify-end" : "justify-start"}`}
    >
      {!isUser && (
        <div className="mt-5 flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-espresso bg-espresso">
          <LogPoseBadge />
        </div>
      )}

      <div
        className={`flex max-w-[85%] flex-col ${isUser ? "items-end" : "items-start"}`}
      >
        <div className="mb-1 flex items-center gap-2 px-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-espresso-faint">
          <span>{isUser ? "You" : "Nakama · Archive"}</span>
          {!isUser && message.content && (
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1 opacity-0 transition hover:text-tangerine group-hover:opacity-100 focus:opacity-100"
              aria-label="Copy response"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-tangerine" />
                  <span className="text-tangerine">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          )}
        </div>

        {isUser ? (
          <div className="ink-panel-sm rounded-sm border border-espresso bg-espresso px-4 py-3 text-sm leading-relaxed text-cream">
            <p className="whitespace-pre-wrap">{message.content}</p>
          </div>
        ) : (
          <div className="ink-panel relative rounded-sm border border-espresso/22 border-l-[3px] border-l-tangerine bg-sheet px-4 py-3.5 text-sm text-espresso sm:px-5">
            {/* Subtle Poneglyph corner registration marks */}
            <span
              className="pointer-events-none absolute right-1.5 top-1.5 h-2 w-2 border-r border-t border-amber"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute bottom-1.5 right-1.5 h-2 w-2 border-b border-r border-amber"
              aria-hidden="true"
            />

            {message.content ? (
              <div className="manga-prose">
                <ReactMarkdown>{message.content}</ReactMarkdown>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 py-0.5">
                <div className="flex items-center gap-1">
                  <span className="ink-dot h-1.5 w-1.5 rounded-full bg-tangerine" />
                  <span className="ink-dot h-1.5 w-1.5 rounded-full bg-amber" />
                  <span className="ink-dot h-1.5 w-1.5 rounded-full bg-espresso" />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-espresso-muted">
                  Consulting the Log...
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {isUser && (
        <div className="mt-5 flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-espresso/30 bg-amber/35 text-espresso">
          <User className="h-3.5 w-3.5" />
        </div>
      )}
    </div>
  );
}