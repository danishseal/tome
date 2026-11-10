import { LogoMark, Wordmark } from "../logo";

const MARK_SIZE = "size-12 shrink-0 sm:size-20 md:size-32";

export function Footer() {
  return (
    <footer className="w-full">
      <div className="flex items-center gap-3 border-x-[24px] border-t-[12px] border-surface-background max-[379px]:grid max-[379px]:grid-cols-[1fr_4fr] max-[379px]:items-start md:border-x-[48px] md:border-t-[16px] lg:border-x-[80px]">
        <a
          aria-label="Tome home"
          className="hidden min-w-0 max-[379px]:block [&_svg]:aspect-square [&_svg]:h-auto [&_svg]:w-full [&>span]:w-full"
          href="#top"
        >
          <span className="flex">
            <LogoMark className={MARK_SIZE} />
          </span>
        </a>
        <div className="min-w-0 flex-1">
          <Wordmark
            tall
            label="Tome"
            className="block h-auto w-full text-black"
          />
        </div>
      </div>
      <div className="dark flex min-h-48 items-start justify-between gap-4 rounded-t-[6px] bg-black px-6 py-10 md:min-h-64 md:items-center md:gap-12 md:px-12 md:py-14 lg:px-20">
        <a
          aria-label="Tome home"
          className="flex shrink-0 items-center justify-center rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-4 max-[379px]:hidden"
          href="#top"
        >
          <span className="flex">
            <LogoMark halo className={MARK_SIZE} />
          </span>
        </a>
      </div>
    </footer>
  );
}
