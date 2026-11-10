"use client";
/**
 * The chat prompt box. Same `SiteComposer` shell as the hero demo: text on
 * the left, microphone + send on the right. The send button scales in when
 * there is something to send and "presses" on submit, like the hero.
 */
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Microphone, Send } from "@/app/components/icons";
import { cn } from "@/app/components/lib/cn";
import { SiteComposer } from "@/app/components/ui/composer";

const EASE = [0.22, 1, 0.36, 1];

export function ChatComposer({
  onSend,
  busy = false,
  autoFocus = true,
  placeholder = "Ask Tome anything…",
  className,
}) {
  const [value, setValue] = useState("");
  const [pressed, setPressed] = useState(false);
  const textareaRef = useRef(null);
  const canSend = value.trim().length > 0 && !busy;

  // Grow with content, up to ~8 lines.
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [value]);

  useEffect(() => {
    if (autoFocus) textareaRef.current?.focus();
  }, [autoFocus]);

  const submit = useCallback(() => {
    if (!canSend) return;
    setPressed(true);
    window.setTimeout(() => setPressed(false), 280);
    onSend(value.trim());
    setValue("");
  }, [canSend, onSend, value]);

  return (
    <form
      className={cn("w-full", className)}
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <SiteComposer className="shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <SiteComposer.Row className="flex-nowrap items-end">
          <SiteComposer.Input className="flex-1 basis-0 pl-0">
            <textarea
              ref={textareaRef}
              rows={1}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  submit();
                }
              }}
              placeholder={placeholder}
              aria-label="Message"
              className="block w-full resize-none border-0 bg-transparent px-3 py-2 text-[13px] leading-[1.6] text-text-primary shadow-none outline-none placeholder:text-text-tertiary focus:shadow-none focus:outline-none focus-visible:shadow-none focus-visible:ring-0 focus-visible:outline-none md:text-base"
              style={{ outline: "none", boxShadow: "none" }}
            />
          </SiteComposer.Input>
        </SiteComposer.Row>
        <SiteComposer.Row className="flex-nowrap">
          <SiteComposer.Trailing>
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, delay: 0.25, ease: EASE }}
            >
              <SiteComposer.IconButton
                size="md"
                tone="secondary"
                aria-label="Dictate"
                disabled
              >
                <Microphone className="size-5" />
              </SiteComposer.IconButton>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, delay: 0.35, ease: EASE }}
            >
              <motion.div
                initial={false}
                animate={{
                  scale: pressed ? [1, 0.84, 1] : 1,
                  opacity: canSend ? 1 : 0.4,
                }}
                transition={{ duration: pressed ? 0.28 : 0.3, ease: EASE }}
              >
                <SiteComposer.IconButton
                  size="md"
                  tone="primary"
                  type="submit"
                  aria-label="Send message"
                  disabled={!canSend}
                  className="disabled:cursor-not-allowed"
                >
                  <Send className="size-5" aria-hidden="true" />
                </SiteComposer.IconButton>
              </motion.div>
            </motion.div>
          </SiteComposer.Trailing>
        </SiteComposer.Row>
      </SiteComposer>
    </form>
  );
}
