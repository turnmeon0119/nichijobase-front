"use client";

import Link from "next/link";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";

const SECRET_EVENT = "nichijobase:secret-door-open";

export default function SecretStairEntrance() {
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleOpen = () => setIsVisible(true);
    window.addEventListener(SECRET_EVENT, handleOpen);

    return () => {
      window.removeEventListener(SECRET_EVENT, handleOpen);
    };
  }, []);

  if (!isMounted || !isVisible) {
    return null;
  }

  return createPortal(
    <div className="secret-door-panel" role="status" aria-live="polite">
      <button
        type="button"
        className="secret-door-close"
        onClick={() => setIsVisible(false)}
        aria-label="地下室の入口を閉じる"
      >
        ×
      </button>
      <Link href="/secret" className="secret-door-link" aria-label="地下室へ入る">
        <span className="secret-door-icon" aria-hidden="true" />
        <span className="secret-door-copy">
          <strong>地下室を見つけました</strong>
          <small>入った人が、一言を残せます</small>
        </span>
      </Link>
    </div>,
    document.body,
  );
}
