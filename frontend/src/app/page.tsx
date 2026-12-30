"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ChatHeader from "@/components/ChatHeader";
import MessageBubble, { Message } from "@/components/MessageBubble";
import ChatInput from "@/components/ChatInput";

/* Minimalist One Piece lore signs (refined monoline SVG) */
function AnchorSign() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 7.5V19.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M8.5 11H15.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M5.5 14.5C5.5 17.8 8.4 19.5 12 19.5C15.6 19.5 18.5 17.8 18.5 14.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HakiRingSign() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <circle cx="12" cy="12" r="5.5" stroke="currentColor" strokeWidth="1.3" />
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeDasharray="2.5 2.5"
      />
    </svg>
  );
}

function DevilFruitSign() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      {/* Stem curl */}
      <path
        d="M12 6.5C12 4.5 13.5 3.5 15.2 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Fruit outline */}
      <circle cx="12" cy="13.5" r="6.8" stroke="currentColor" strokeWidth="1.4" />
      {/* Iconic Devil Fruit spiral swirl */}
      <path
        d="M12 13.5C12.8 13.5 13.3 12.8 13 12C12.5 10.9 10.8 10.8 10 11.9C9 13.3 9.4 15.5 11.2 16.2C13.3 17 15.7 15.7 16 13.3"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GrandLineEmblem() {
  return (
    <div className="relative flex items-center justify-center">
      <svg
        viewBox="0 0 260 220"
        fill="none"
        className="h-32 w-36 sm:h-36 sm:w-44"
        aria-hidden="true"
      >
        {/* Outer nautical chart rings */}
        <circle cx="130" cy="110" r="88" stroke="#5B1A03" strokeOpacity="0.14" strokeWidth="1" />
        <circle
          cx="130"
          cy="110"
          r="76"
          stroke="#EE7022"
          strokeOpacity="0.38"
          strokeWidth="1.1"
          strokeDasharray="3 5"
        />
        <circle cx="130" cy="110" r="56" stroke="#FFC15C" strokeOpacity="0.65" strokeWidth="1.4" />

        {/* Grand Line meridian crosshairs */}
        <line x1="22" y1="110" x2="238" y2="110" stroke="#5B1A03" strokeOpacity="0.18" strokeWidth="1" />
        <line x1="130" y1="12" x2="130" y2="208" stroke="#5B1A03" strokeOpacity="0.14" strokeWidth="1" />

        {/* Calm Belt / diagonal compass ticks */}
        <line x1="68" y1="48" x2="192" y2="172" stroke="#5B1A03" strokeOpacity="0.09" strokeWidth="1" />
        <line x1="192" y1="48" x2="68" y2="172" stroke="#5B1A03" strokeOpacity="0.09" strokeWidth="1" />

        {/* Stylized Straw Hat silhouette centered over the compass */}
        <path
          d="M90 112C90 88 108 72 130 72C152 72 170 88 170 112"
          fill="#FFC15C"
          fillOpacity="0.35"
          stroke="#5B1A03"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Iconic burnt-tangerine sash ribbon */}
        <path
          d="M89.5 108H170.5"
          stroke="#EE7022"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Refined wide brim */}
        <path
          d="M52 122C82 133 178 133 208 122"
          stroke="#5B1A03"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M58 119C88 110 172 110 202 119"
          stroke="#5B1A03"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* North / South Log Pose cardinal pointers */}
        <path d="M130 22L135 52L130 46L125 52L130 22Z" fill="#EE7022" />
        <path d="M130 198L125 168L130 174L135 168L130 198Z" fill="#5B1A03" />

        {/* Subtle geometric Poneglyph diamonds on East/West */}
        <rect x="218" y="106" width="8" height="8" transform="rotate(45 222 110)" fill="#FFC15C" stroke="#5B1A03" strokeWidth="1" />
        <rect x="34" y="106" width="8" height="8" transform="rotate(45 38 110)" fill="#FFC15C" stroke="#5B1A03" strokeWidth="1" />
      </svg>
    </div>
  );
}

const SUGGESTIONS = [
  {
    code: "LOG 01",
    tag: "History",
    prompt: "Chno huwa l'Rocky Port Incident?",
    icon: AnchorSign,
  },
  {
    code: "LOG 02",
    tag: "Combat",
    prompt: "Chre7 liya Haki b 3 dyal anwa3o",
    icon: HakiRingSign,
  },
  {
    code: "LOG 03",
    tag: "Lore",
    prompt: "Chno l'farq bin Devil Fruit w Haki?",
    icon: DevilFruitSign,
  },
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (text: string) => {
    const userMessage: Message = { role: "user", content: text };
    const updatedMessages = [...messages, userMessage];

    setMessages([...updatedMessages, { role: "assistant", content: "" }]);
    setIsLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const response = await fetch(`${apiUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Failed to connect to the backend");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        assistantText += decoder.decode(value, { stream: true });

        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = { role: "assistant", content: assistantText };
          return copy;
        });
      }
    } catch {
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = {
          role: "assistant",
          content:
            "Sorry, something went wrong. Make sure the FastAPI backend is running.",
        };
        return copy;
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-manga-canvas flex min-h-screen flex-col text-espresso">
      <ChatHeader
        hasMessages={messages.length > 0}
        onNewChat={() => setMessages([])}
      />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6">
        {messages.length === 0 ? (
          <div className="relative flex flex-1 flex-col items-center justify-center py-6 text-center">
            {/* Editorial volume eyebrow */}
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-espresso/25" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-espresso-muted">
                Vol. I · Grand Line Archive
              </span>
              <span className="h-px w-8 bg-espresso/25" />
            </div>

            <GrandLineEmblem />

            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[0.04em] text-espresso sm:text-[2.2rem]">
              Consult the Log
            </h2>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-espresso-muted">
              Deep dives into arcs, Haki systems, Devil Fruits, Void Century
              mysteries, and unresolved incidents across the Grand Line.
            </p>

            {/* Indexed archive prompt cards with custom One Piece lore signs */}
            <div className="mt-9 grid w-full max-w-2xl grid-cols-1 gap-3.5 text-left sm:grid-cols-3">
              {SUGGESTIONS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.code}
                    onClick={() => handleSend(item.prompt)}
                    className="ink-panel ink-panel-hover group relative flex flex-col justify-between rounded-sm border border-espresso/25 bg-sheet p-4 transition duration-150 hover:-translate-y-0.5 hover:border-tangerine"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-tangerine">
                        <Icon />
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-espresso-muted">
                          {item.code}
                        </span>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-espresso-faint transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-tangerine" />
                    </div>

                    <p className="mt-3.5 text-[13px] font-medium leading-snug text-espresso">
                      {item.prompt}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-rule pt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-espresso-faint">
                      <span>{item.tag}</span>
                      <span className="h-1.5 w-1.5 rotate-45 bg-amber" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 pb-1">
              <span className="h-px flex-1 bg-rule" />
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-espresso-faint">
                <span className="h-1.5 w-1.5 rotate-45 bg-tangerine" aria-hidden="true" />
                Active Log Entry
                <span className="h-1.5 w-1.5 rotate-45 bg-tangerine" aria-hidden="true" />
              </span>
              <span className="h-px flex-1 bg-rule" />
            </div>

            {messages.map((msg, idx) => (
              <MessageBubble key={idx} message={msg} />
            ))}
          </>
        )}
        <div ref={bottomRef} />
      </main>

      <ChatInput onSend={handleSend} disabled={isLoading} />
    </div>
  );
}