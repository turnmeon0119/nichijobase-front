"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const REQUIRED_TAPS = 5;
const RESET_MS = 3000;
const SECRET_EVENT = "nichijobase:secret-door-open";

export default function SecretLogo() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const tapCount = useRef(0);
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, []);

  const handleSecretTap = () => {
    if (resetTimer.current) {
      window.clearTimeout(resetTimer.current);
    }

    tapCount.current += 1;

    if (tapCount.current >= REQUIRED_TAPS) {
      tapCount.current = 0;
      resetTimer.current = null;
      window.dispatchEvent(new Event(SECRET_EVENT));
      return;
    }

    resetTimer.current = window.setTimeout(() => {
      tapCount.current = 0;
      resetTimer.current = null;
    }, RESET_MS);
  };

  return (
    <div className="flex shrink-0 items-center gap-3">
      <button
        type="button"
        onClick={handleSecretTap}
        className={`secret-logo-trigger ${isHome ? "secret-logo-trigger-home" : ""} grid size-8 place-items-center rounded-full bg-[var(--foreground)] text-xs font-bold text-white`}
        aria-label="秘密の入口を探す"
        title="日"
      >
        日
      </button>
      <Link href="/" className="display-font text-xl hover:opacity-70 md:text-2xl">
        日常BASE
      </Link>
    </div>
  );
}
