"use client";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { BUTTON_BASE } from "./buttons";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STORAGE_KEY = "tome-demo-waitlist";

function Field({
  label,
  hint,
  icon,
  ...input
}: {
  label: string;
  hint?: string;
  icon: ReactNode;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className="group/field flex w-full flex-col gap-2">
      <label className="font-sans text-base" htmlFor={id}>
        {label}
      </label>
      <div className="flex h-10 w-full cursor-text items-center gap-2 rounded-lg border border-border-secondary bg-surface-secondary px-3 transition-colors focus-within:border-border-primary focus-within:bg-surface-tertiary focus-within:ring-2 focus-within:ring-focus-ring focus-within:ring-inset hover:border-border-primary hover:bg-surface-tertiary [&_svg]:size-6 [&_svg]:shrink-0 [&_svg]:text-text-tertiary">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {icon}
        </svg>
        <input
          id={id}
          className="w-full min-w-0 bg-transparent text-base tracking-[0.02em] text-text-primary placeholder:text-text-tertiary focus-visible:ring-0"
          {...input}
        />
      </div>
      {hint && (
        <div aria-live="polite">
          <div className="font-sans text-sm text-text-secondary">{hint}</div>
        </div>
      )}
    </div>
  );
}

/**
 * Waitlist dialog. No backend is connected yet, so a submission is only
 * remembered in this browser.
 */
export function WaitlistModal({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  const dialog = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [twitter, setTwitter] = useState("");
  const [saved, setSaved] = useState(false);
  const [closing, setClosing] = useState(false);

  // Fade out before unmounting, mirroring the 150ms hide animation.
  const close = () => {
    setClosing(true);
    window.setTimeout(onClose, 150);
  };

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    dialog.current?.querySelector<HTMLInputElement>("input")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab" || !dialog.current) return;
      const focusable = dialog.current.querySelectorAll<HTMLElement>(
        "button:not(:disabled), input, a[href]",
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const state = closing ? { "data-closed": "" } : { "data-open": "" };

  return (
    <div>
      <div
        {...state}
        role="presentation"
        aria-hidden="true"
        onClick={close}
        className="fixed inset-0 z-modal-overlay bg-overlay backdrop-blur-sm data-closed:animate-overlay-hide data-open:animate-overlay-show"
      />
      <div
        {...state}
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="fixed top-1/2 left-1/2 z-modal flex w-full max-w-[480px] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-surface-primary text-text-primary focus:outline-none data-closed:animate-content-hide data-open:animate-content-show max-[512px]:max-w-[calc(100%-2rem)]"
      >
        <h2 id={titleId} className="sr-only">
          Join the waitlist
        </h2>
        <button
          type="button"
          aria-label="Close"
          onClick={close}
          className="absolute top-4 right-4 z-10 grid size-8 place-items-center rounded-md text-text-tertiary transition-colors hover:bg-surface-tertiary [&_svg]:size-4"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M18.2929 19.7071C18.6834 20.0976 19.3166 20.0976 19.7071 19.7071C20.0976 19.3166 20.0976 18.6834 19.7071 18.2929L13.4142 12L19.7071 5.70711C20.0976 5.31658 20.0976 4.68342 19.7071 4.29289C19.3166 3.90237 18.6834 3.90237 18.2929 4.29289L12 10.5858L5.70711 4.29289C5.31658 3.90237 4.68342 3.90237 4.29289 4.29289C3.90237 4.68342 3.90237 5.31658 4.29289 5.70711L10.5858 12L4.29289 18.2929C3.90237 18.6834 3.90237 19.3166 4.29289 19.7071C4.68342 20.0976 5.31658 20.0976 5.70711 19.7071L12 13.4142L18.2929 19.7071Z"
              fill="currentColor"
            />
          </svg>
        </button>
        <div className="max-h-[calc(100dvh-2rem)] min-h-0 overflow-y-auto overscroll-contain p-4 font-sans text-sm text-text-primary">
          <form
            noValidate
            className="flex w-full flex-col items-center gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              try {
                localStorage.setItem(
                  STORAGE_KEY,
                  JSON.stringify({ email, twitter }),
                );
              } catch {
                // Private browsing: nothing to persist, still confirm below.
              }
              setSaved(true);
            }}
          >
            <div className="flex flex-col gap-3 text-center">
              <span className="font-sans text-2xl tracking-tight">
                Join the waitlist
              </span>
              <p className="font-sans text-pretty text-text-secondary">
                We&apos;re opening access to Tome in batches. Leave your email
                to get an invitation.
              </p>
            </div>
            {saved ? (
              <div
                role="status"
                className="flex w-full flex-col gap-2 rounded-lg bg-surface-secondary p-4 text-center"
              >
                <strong className="text-base font-medium">
                  Your interest is saved on this device.
                </strong>
                <p className="text-text-secondary">
                  This preview does not send your details anywhere yet.
                </p>
              </div>
            ) : (
              <>
                <Field
                  label="Email"
                  hint="We'll email you when your spot is ready."
                  icon={
                    <>
                      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                    </>
                  }
                  type="email"
                  placeholder="Email address"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                <Field
                  label="Twitter handle (optional)"
                  icon={
                    <>
                      <circle cx="12" cy="12" r="4" />
                      <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
                    </>
                  }
                  placeholder="yourhandle"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={twitter}
                  onChange={(event) => setTwitter(event.target.value)}
                />
                <button
                  type="submit"
                  disabled={!EMAIL_PATTERN.test(email)}
                  className={`${BUTTON_BASE} h-10 w-full rounded-lg bg-button-primary-default px-4 text-sm font-medium text-text-inverted-primary transition-all duration-300 ease-out hover:bg-button-primary-hovered active:scale-[0.97] active:bg-button-primary-default disabled:bg-button-disabled disabled:text-text-disabled`}
                >
                  Join waitlist
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
