import type React from "react";
import style from "./LoadingState.module.css";

interface LoadingStateProps {
  variant?: "overlay" | "inline";
  children?: React.ReactNode;
}

export function LoadingState({
  variant = "overlay",
  children,
}: LoadingStateProps) {
  return (
    <div
      className={`${style.container} ${style[variant]}`}
      role='status'
      aria-live='polite'
      aria-busy='true'
    >
      <section className={style.loading}>
        <div className={style.message}>{children}</div>
        <span className={style.loading__anim}></span>
      </section>
    </div>
  );
}
