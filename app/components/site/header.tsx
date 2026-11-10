"use client";
import { LogoMark, Wordmark } from "../logo";
import { WaitlistButton } from "./buttons";

export function Header({ onJoinWaitlist }: { onJoinWaitlist: () => void }) {
  return (
    <header className="sticky top-0 z-page-chrome bg-surface-background">
      <div className="mx-auto flex h-20 w-full max-w-[1280px] items-center justify-between gap-2 px-6 max-[399px]:px-4 md:px-10">
        <a
          aria-label="Tome home"
          className="flex shrink-0 items-center gap-2 max-[399px]:gap-1.5"
          href="#top"
        >
          <LogoMark className="size-7 shrink-0 max-[399px]:size-6" />
          <Wordmark className="h-5 w-auto overflow-visible text-text-primary max-[399px]:h-4" />
        </a>
        <div className="flex shrink-0 items-center gap-4 max-[399px]:gap-2">
          <WaitlistButton compact onClick={onJoinWaitlist} />
        </div>
      </div>
    </header>
  );
}
