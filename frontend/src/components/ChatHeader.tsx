"use client";

import { RotateCcw } from "lucide-react";

interface ChatHeaderProps {
  onNewChat: () => void;
  hasMessages: boolean;
}

/* Minimalist architectural Straw Hat crest — refined, non-cartoon linework */
function StrawHatEmblem() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className="h-6 w-6"
      aria-hidden="true"
    >
      {/* Subtle compass ring framing the hat */}
      <circle
        cx="18"
        cy="18"
        r="15"
        stroke="#FFC15C"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="2 2.5"
      />
      {/* Straw hat crown */}
      <path
        d="M11 19C11 14.3 14.1 11 18 11C21.9 11 25 14.3 25 19"
        stroke="#FFC15C"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Iconic ribbon band */}
      <path
        d="M10.8 18.2H25.2"
        stroke="#EE7022"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Sweeping brim */}
      <path
        d="M5.5 21C9.5 22.8 26.5 22.8 30.5 21"
        stroke="#FFF4D2"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M6.8 20.5C11 19 25 19 29.2 20.5"
        stroke="#FFC15C"
        strokeOpacity="0.7"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ChatHeader({
  onNewChat,
  hasMessages,
}: ChatHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-espresso/20 bg-cream/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="ink-panel-sm flex h-10 w-10 items-center justify-center rounded-sm border border-espresso bg-espresso">
            <StrawHatEmblem />
          </div>

          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <h1 className="font-display text-sm font-semibold tracking-[0.14em] text-espresso sm:text-[15px]">
                NAKAMA BOT
              </h1>
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-tangerine"
                aria-hidden="true"
              />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-espresso-muted">
              Grand Line Archive · 記録指針
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {hasMessages && (
            <button
              onClick={onNewChat}
              className="ink-panel-sm flex items-center gap-1.5 rounded-sm border border-espresso/30 bg-sheet px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-espresso transition hover:border-tangerine hover:bg-tangerine hover:text-sheet active:translate-y-px"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              New Chat
            </button>
          )}
        </div>
      </div>
      {/* Dual amber-tangerine sunset accent rule */}
      <div className="h-[2.5px] w-full bg-gradient-to-r from-amber/50 via-tangerine to-espresso/60" />
    </header>
  );
}