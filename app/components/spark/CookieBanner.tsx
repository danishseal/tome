"use client";

import { useEffect, useState } from "react";

const KEY = "sp-cookies-ok";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reads browser-only storage after mount
      if (!localStorage.getItem(KEY)) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  const accept = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
    setShow(false);
  };

  return (
    <section className="sp-cookie" aria-label="Cookie notice">
      <p>
        Using this site means you&apos;re okay with us using <a href="/privacy-policy">cookies</a> to give
        you a better experience and keep things running well.
      </p>
      <button type="button" onClick={accept}>
        Okay
      </button>
    </section>
  );
}
