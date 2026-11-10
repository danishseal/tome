"use client";
/**
 * Chat layout: collapsible sidebar on the left, conversation in the middle.
 * A fresh chat shows the greeting and composer centred; on the first send
 * the composer glides to the bottom and the thread takes over the column.
 */
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Sidebar2 } from "@/app/components/icons";
import { cn } from "@/app/components/lib/cn";
import { LogoMark } from "@/app/components/logo";
import { Button } from "@/app/components/ui/button";
import { ScrollerContext } from "./cards";
import { ChatComposer } from "./chat-composer";
import { AssistantMessage, UserMessage } from "./messages";
import { Sidebar } from "./sidebar";
import {
  SEED_CONVERSATIONS,
  SUGGESTIONS,
  planFor,
  replyFor,
  titleFor,
} from "./mock-assistant";

const EASE = [0.22, 1, 0.36, 1];
const STEP_MS = 660;
let uid = 0;
const nextId = (p) => `${p}-${Date.now().toString(36)}-${++uid}`;

export function ChatApp() {
  const [conversations, setConversations] = useState(SEED_CONVERSATIONS);
  const [activeId, setActiveId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const scrollerRef = useRef(null);
  const timers = useRef([]);

  // Start collapsed on small screens.
  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) setSidebarOpen(false);
  }, []);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const active = conversations.find((c) => c.id === activeId) ?? null;
  const messages = active?.messages ?? [];
  const empty = messages.length === 0;
  const busy = messages.some(
    (m) => m.role === "assistant" && m.phase && m.phase !== "done",
  );

  const patchMessage = useCallback((convId, msgId, patch) => {
    setConversations((list) =>
      list.map((c) =>
        c.id !== convId
          ? c
          : {
              ...c,
              messages: c.messages.map((m) =>
                m.id === msgId ? { ...m, ...patch } : m,
              ),
            },
      ),
    );
  }, []);

  const send = useCallback(
    (text) => {
      const convId = activeId ?? nextId("c");
      const userMsg = { id: nextId("m"), role: "user", text, fresh: true };
      const steps = planFor(text);
      const { paragraphs, cards } = replyFor(text);
      const reply = {
        id: nextId("m"),
        role: "assistant",
        text: paragraphs,
        cards,
        steps,
        phase: "thinking",
        activeStep: 0,
      };

      setConversations((list) => {
        if (list.some((c) => c.id === convId)) {
          return list.map((c) =>
            c.id === convId
              ? { ...c, messages: [...c.messages, userMsg, reply] }
              : c,
          );
        }
        return [
          {
            id: convId,
            title: titleFor(text),
            group: "Today",
            messages: [userMsg, reply],
          },
          ...list,
        ];
      });
      setActiveId(convId);

      // Walk the thinking steps, then hand over to streaming.
      steps.forEach((_, i) => {
        if (i === 0) return;
        timers.current.push(
          window.setTimeout(
            () => patchMessage(convId, reply.id, { activeStep: i }),
            400 + STEP_MS * i,
          ),
        );
      });
      timers.current.push(
        window.setTimeout(
          () =>
            patchMessage(convId, reply.id, {
              phase: "streaming",
              activeStep: steps.length,
            }),
          400 + STEP_MS * steps.length + 300,
        ),
      );
    },
    [activeId, patchMessage],
  );

  // Keep the newest message in view.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages.length, messages.map((m) => m.phase).join()]);

  const deleteConversation = (id) => {
    setConversations((list) => list.filter((c) => c.id !== id));
    if (id === activeId) setActiveId(null);
  };

  return (
    <div className="relative flex h-full w-full overflow-hidden bg-surface-background">
      <AnimatePresence>
        {sidebarOpen && (
          <motion.button
            key="scrim"
            type="button"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-elevated bg-black/20 md:hidden"
          />
        )}
      </AnimatePresence>
      <Sidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen((o) => !o)}
        conversations={conversations}
        activeId={activeId}
        onSelect={(id) => {
          setActiveId(id);
          if (window.matchMedia("(max-width: 767px)").matches)
            setSidebarOpen(false);
        }}
        onNew={() => setActiveId(null)}
        onDelete={deleteConversation}
      />

      <section className="relative flex h-full min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="flex h-14 shrink-0 items-center gap-2 px-3">
          <AnimatePresence initial={false}>
            {!sidebarOpen && (
              <motion.button
                key="open"
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open sidebar"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="flex size-8 items-center justify-center rounded-lg text-text-tertiary transition-colors hover:bg-text-primary/[0.06] hover:text-text-primary"
              >
                <Sidebar2 className="size-5" />
              </motion.button>
            )}
          </AnimatePresence>
          <div className="flex h-8 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-text-primary">
            Tome
            <span className="text-text-tertiary">Preview</span>
          </div>
        </header>

        <LayoutGroup>
          <ScrollerContext.Provider value={scrollerRef}>
          <div className="flex min-h-0 flex-1 flex-col">
            {/* Thread or greeting */}
            <div
              ref={scrollerRef}
              className={cn(
                "min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4",
                empty && "flex flex-col justify-end overflow-hidden",
              )}
            >
              <div className="mx-auto w-full max-w-[720px]">
                {empty ? (
                  <motion.div
                    key={`greeting-${activeId ?? "new"}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="flex flex-col items-center gap-4 pb-8 text-center"
                  >
                    <LogoMark className="size-12" />
                    <h1 className="text-[26px] leading-tight font-medium tracking-[-0.02em] text-text-primary md:text-[32px]">
                      What can I watch for you?
                    </h1>
                    <p className="max-w-[420px] text-[15px] leading-relaxed text-text-tertiary">
                      Describe a market, a condition and an action. Tome keeps
                      an eye on it and acts when it happens.
                    </p>
                  </motion.div>
                ) : (
                  <div className="flex flex-col gap-6 py-6">
                    <AnimatePresence initial={false}>
                      {messages.map((m) =>
                        m.role === "user" ? (
                          <UserMessage key={m.id} text={m.text} animate={!!m.fresh} />
                        ) : (
                          <AssistantMessage
                            key={m.id}
                            paragraphs={m.text}
                            cards={m.cards}
                            steps={m.steps ?? []}
                            phase={m.phase ?? "done"}
                            activeStep={m.activeStep ?? 0}
                            onStreamed={() =>
                              patchMessage(activeId, m.id, { phase: "done" })
                            }
                          />
                        ),
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </div>

            {/* Composer: centred when empty, docked when chatting */}
            <motion.div
              layout
              transition={{ layout: { duration: 0.55, ease: EASE } }}
              className={cn(
                "mx-auto w-full shrink-0 px-4",
                empty ? "max-w-[560px]" : "max-w-[720px] pb-4",
              )}
            >
              <ChatComposer
                key={activeId ?? "new"}
                onSend={send}
                busy={busy}
                placeholder={
                  empty
                    ? "Alert me when…"
                    : "Reply to Tome…"
                }
              />
              <AnimatePresence>
                {empty ? (
                  <motion.div
                    key="chips"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8, transition: { duration: 0.15 } }}
                    transition={{ duration: 0.45, delay: 0.45, ease: EASE }}
                    className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2"
                  >
                    {SUGGESTIONS.map((s, i) => (
                      <motion.div
                        key={s}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.5 + 0.06 * i, ease: EASE }}
                      >
                        <Button
                          variant="v2-chip"
                          size="xs"
                          className="h-auto w-full justify-start px-3 py-2 text-left text-[13px] leading-snug font-normal whitespace-normal"
                          onClick={() => send(s)}
                        >
                          {s}
                        </Button>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.p
                    key="footnote"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="pt-2 text-center text-xs text-text-tertiary"
                  >
                    Tome is a preview. Replies are simulated.
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
            <motion.div layout className={empty ? "flex-[0.9]" : "h-0"} />
          </div>
          </ScrollerContext.Provider>
        </LayoutGroup>
      </section>
    </div>
  );
}
