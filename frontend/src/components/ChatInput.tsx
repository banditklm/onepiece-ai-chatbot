"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { ArrowUp, Loader2 } from "lucide-react";

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 144)}px`;
  }, [input]);

  const handleSubmit = () => {
    const trimmed = input.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="sticky bottom-0 z-10 bg-gradient-to-t from-cream via-cream/95 to-transparent pb-5 pt-4">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="ink-panel flex items-end gap-2 rounded-sm border border-espresso/30 bg-sheet p-2 transition focus-within:border-tangerine">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about lore, arcs, Haki, Devil Fruits, or theories..."
            disabled={disabled}
            className="max-h-36 w-full resize-none bg-transparent px-3 py-2 text-sm leading-relaxed text-espresso placeholder:text-espresso-faint focus:outline-none disabled:opacity-50"
          />
          <button
            onClick={handleSubmit}
            disabled={disabled || !input.trim()}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-espresso bg-espresso text-amber transition hover:border-tangerine hover:bg-tangerine hover:text-sheet disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Send message"
          >
            {disabled ? (
              <Loader2 className="h-4 w-4 animate-spin text-amber" />
            ) : (
              <ArrowUp className="h-4 w-4" />
            )}
          </button>
        </div>

        <div className="mt-2.5 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.12em] text-espresso-faint">
          <span>Enter to send · Shift + Enter for new line</span>
          <span className="hidden sm:inline text-espresso-muted/80">
            Log Pose · Locked On
          </span>
        </div>
      </div>
    </div>
  );
}