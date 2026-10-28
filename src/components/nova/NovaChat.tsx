
import { useCallback, useEffect, useRef, useState } from "react";
import "./NovaChat.css";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "Explore your services",
  "I have a project idea",
  "Tell me about 3D design",
];

export default function NovaChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Welcome to NOVAVERSE. I'm NOVA, your creative companion. What are you imagining today?",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const closeChat = useCallback(() => {
    setIsOpen(false);
    launcherRef.current?.focus();
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    bottomRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [messages, isSending, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeChat();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeChat, isOpen]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  async function sendMessage(text: string) {
    const content = text.trim();

    if (!content || isSending) return;

    const conversation: Message[] = [
      ...messages,
      { role: "user", content },
    ];

    setMessages(conversation);
    setInput("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: conversation.slice(-8),
        }),
      });

      const data = await response.json();

      if (!response.ok || typeof data.reply !== "string") {
        throw new Error(data.error || "Request failed");
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: data.reply },
      ]);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            "I'm having trouble connecting right now. Please try again, or contact us through the project enquiry form.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="nova-widget">
      {isOpen && (
        <section
          className="nova-panel"
          aria-label="NOVA chat assistant"
          aria-busy={isSending}
        >
          <header className="nova-header">
            <div className="nova-brand">
              <div className="nova-mark" aria-hidden="true">
                N.
              </div>

              <div>
                <div className="nova-name">NOVA</div>
                <div className="nova-subtitle">
                  THE NOVAVERSE COMPANION
                </div>
              </div>
            </div>

            
<div className="nova-header-actions">
  <button
    className="nova-home"
    type="button"
    onClick={() => {
      setMessages([
        {
          role: "assistant",
          content:
            "Welcome to NOVAVERSE. I'm NOVA, your creative companion. What are you imagining today?",
        },
      ]);
      setInput("");
      setIsSending(false);
    }}
    aria-label="Return to NOVA welcome screen"
    title="Start a new conversation"
  >
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m3 10 9-7 9 7" />
      <path d="M5 9v11h14V9" />
      <path d="M9 20v-7h6v7" />
    </svg>
  </button>

  <button
    className="nova-close"
    type="button"
    onClick={closeChat}
    aria-label="Close chat"
  >
    ×
  </button>
</div>

          </header>

          <div className="nova-intro">
            <span className="nova-eyebrow">A SPACE TO EXPLORE</span>
            <h2>Ideas begin somewhere.</h2>
            <p>
              Ask about our services, explore a possibility,
              or tell me what you're working on.
            </p>
          </div>

          <div className="nova-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div
                className={`nova-message nova-message-${message.role}`}
                key={`${index}-${message.role}`}
              >
                {message.role === "assistant" && (
                  <span className="nova-message-label">NOVA</span>
                )}

                <p className="nova-message-content">
  {message.content
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/^\s*[-*]\s+/gm, "• ")
    .split("\n")
    .map((line, lineIndex) => (
      <span key={lineIndex}>
        {line}
        <br />
      </span>
    ))}
</p>
              </div>
            ))}

            {isSending && (
              <div
                className="nova-typing"
                role="status"
                aria-label="NOVA is responding"
              >
                <span />
                <span />
                <span />
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {messages.length === 1 && (
            <div className="nova-suggestions">
              <span className="nova-eyebrow">START A CONVERSATION</span>

              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  disabled={isSending}
                  onClick={() => void sendMessage(suggestion)}
                >
                  {suggestion}
                  <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
          )}

          <form className="nova-composer" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Share an idea..."
              aria-label="Message NOVA"
              maxLength={1200}
              disabled={isSending}
            />

            <button
              type="submit"
              disabled={isSending || !input.trim()}
              aria-label="Send message"
            >
              ↗
            </button>
          </form>

          <footer className="nova-footer">
            <span>DESIGNED TO EXPLORE.</span>
            <a href="/contact">START A PROJECT ↗</a>
          </footer>
        </section>
      )}

      <button
        ref={launcherRef}
        className={`nova-launcher ${isOpen ? "nova-launcher-open" : ""}`}
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close NOVA chat" : "Chat with NOVA"}
        aria-expanded={isOpen}
      >
        <span className="nova-launcher-symbol">
          {isOpen ? "×" : "N."}
        </span>

        {!isOpen && <span className="nova-launcher-label">ASK NOVA</span>}
      </button>
    </div>
  );
}
