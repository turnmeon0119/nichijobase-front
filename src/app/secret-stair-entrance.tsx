"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const SECRET_EVENT = "nichijobase:secret-door-open";

export default function SecretStairEntrance() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsVisible(true);
    window.addEventListener(SECRET_EVENT, handleOpen);

    return () => {
      window.removeEventListener(SECRET_EVENT, handleOpen);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="secret-door-panel" role="status" aria-live="polite">
      <button
        type="button"
        className="secret-door-close"
        onClick={() => setIsVisible(false)}
        aria-label="地下通路の入口を閉じる"
      >
        ×
      </button>
      <span className="editorial-label">hidden stairs</span>
      <Link href="/secret" className="secret-door-link" aria-label="地下通路へ進む">
        <span className="secret-door-icon" aria-hidden="true" />
        <span>地下通路へ降りる</span>
      </Link>
      <p className="secret-door-note">入口が開きました。この表示は閉じるまで画面右下に残ります。</p>
    </div>
  );
}
