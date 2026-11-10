"use client";
/**
 * ChatGPT-style sidebar: new chat, search, conversations grouped by day,
 * account row at the bottom. Collapses to zero width with a spring.
 */
import { Search, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { LogoMark, Wordmark } from "@/app/components/logo";
import { Pen, Sidebar2 } from "@/app/components/icons";
import { cn } from "@/app/components/lib/cn";

const ROW =
  "group flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-left text-sm text-text-secondary transition-[background-color,color] duration-200 ease-out hover:bg-text-primary/[0.05] hover:text-text-primary motion-reduce:transition-none";

export function Sidebar({
  open,
  onToggle,
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
}) {
  const groups = [];
  for (const c of conversations) {
    let g = groups.find((x) => x.label === c.group);
    if (!g) groups.push((g = { label: c.group, items: [] }));
    g.items.push(c);
  }

  return (
    <motion.aside
      initial={false}
      animate={{ width: open ? 272 : 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 36, mass: 0.9 }}
      className="relative h-full shrink-0 overflow-hidden bg-surface-primary max-md:absolute max-md:inset-y-0 max-md:left-0 max-md:z-page-chrome"
      aria-hidden={!open}
    >
      <motion.div
        initial={false}
        animate={{ opacity: open ? 1 : 0 }}
        transition={{ duration: open ? 0.3 : 0.15, delay: open ? 0.1 : 0 }}
        className="flex h-full w-[272px] flex-col border-r border-border-primary"
      >
        <div className="flex h-14 items-center justify-between px-3">
          <Link href="/" className="flex items-center gap-2 pl-1" aria-label="Tome home">
            <LogoMark className="size-6 shrink-0" />
            <Wordmark className="h-4 w-auto overflow-visible text-text-primary" />
          </Link>
          <button
            type="button"
            onClick={onToggle}
            aria-label="Close sidebar"
            className="flex size-8 items-center justify-center rounded-lg text-text-tertiary transition-colors hover:bg-text-primary/[0.06] hover:text-text-primary"
          >
            <Sidebar2 className="size-5" />
          </button>
        </div>

        <div className="flex flex-col gap-0.5 px-3">
          <button type="button" onClick={onNew} className={cn(ROW, "font-medium text-text-primary")}>
            <Pen className="size-[18px] text-text-secondary" />
            New chat
          </button>
          <label className={cn(ROW, "cursor-text")}>
            <Search className="size-[18px] shrink-0 text-text-tertiary" strokeWidth={1.75} />
            <input
              type="search"
              placeholder="Search chats"
              className="w-full bg-transparent text-sm outline-none placeholder:text-text-tertiary"
            />
          </label>
        </div>

        <nav className="scroll-fade mt-4 min-h-0 flex-1 overflow-y-auto px-3 pb-6" aria-label="Chats">
          {groups.map((g) => (
            <div key={g.label} className="mb-4">
              <p className="px-2.5 pb-1.5 text-xs font-medium text-text-tertiary">{g.label}</p>
              <ul className="flex flex-col gap-0.5">
                <AnimatePresence initial={false}>
                  {g.items.map((c) => {
                    const active = c.id === activeId;
                    return (
                      <motion.li
                        key={c.id}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="relative overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => onSelect(c.id)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            ROW,
                            "pr-8",
                            active && "bg-text-primary/[0.06] text-text-primary",
                          )}
                        >
                          <span className="truncate">{c.title}</span>
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${c.title}`}
                          onClick={() => onDelete(c.id)}
                          className="absolute top-1/2 right-1.5 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-text-tertiary opacity-0 transition-opacity hover:bg-text-primary/[0.08] hover:text-text-primary focus-visible:opacity-100 group-hover:opacity-100 [li:hover_&]:opacity-100"
                        >
                          <Trash2 className="size-3.5" strokeWidth={1.75} />
                        </button>
                      </motion.li>
                    );
                  })}
                </AnimatePresence>
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-border-primary p-3">
          <button type="button" className={cn(ROW, "h-11")}>
            <span className="flex size-7 items-center justify-center rounded-full bg-text-primary">
              <LogoMark halo className="size-4" />
            </span>
            <span className="flex min-w-0 flex-col items-start leading-tight">
              <span className="truncate text-sm text-text-primary">Tome preview</span>
              <span className="text-xs text-text-tertiary">Free plan</span>
            </span>
          </button>
        </div>
      </motion.div>
    </motion.aside>
  );
}
