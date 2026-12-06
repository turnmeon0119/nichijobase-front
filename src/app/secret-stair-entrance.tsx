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
    <div className="secret-stair-wrap" role="status" aria-live="polite">
      <Link href="/secret" className="secret-stair-link" aria-label="地下通路へ進む">
        <span>
          <span className="editorial-label">hidden stairs</span>
          <span className="secret-stair-title">地下通路へ</span>
        </span>
        <span className="secret-stair-illustration" aria-hidden="true">
          <span className="secret-stair-hatch" />
          <span className="secret-stair-hole" />
          <span className="secret-stair-ladder secret-stair-ladder-left" />
          <span className="secret-stair-ladder secret-stair-ladder-right" />
          <span className="secret-stair-rung secret-stair-rung-1" />
          <span className="secret-stair-rung secret-stair-rung-2" />
          <span className="secret-stair-rung secret-stair-rung-3" />
          <span className="secret-stair-step secret-stair-step-1" />
          <span className="secret-stair-step secret-stair-step-2" />
          <span className="secret-stair-step secret-stair-step-3" />
          <span className="secret-stair-step secret-stair-step-4" />
          <span className="secret-stair-glow" />
        </span>
      </Link>
    </div>
  );
}
