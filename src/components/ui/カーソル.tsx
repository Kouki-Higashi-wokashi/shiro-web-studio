"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
} from "react";
import { gsap } from "gsap";

/**
 * カーソル体系（design-knowledge.md 第12章準拠）
 * - OSカーソルは消さない（cursor:none禁止・6-6）。追従ドットは装飾オーバーレイ
 * - 位置は命令的（GSAP quickTo）・状態は宣言的（useReducer）に分離（12-3）
 * - 状態はdata-cursor属性への委譲で切り替える。pointermoveでは状態を触らない
 * - タッチ端末（pointer:coarse）とreduced-motionでは起動しない
 */
export type カーソル状態 =
  | "default"
  | "hover-link"
  | "hover-cta"
  | "hover-video"
  | "text-select"
  | "drag"
  | "disabled"
  | "hidden";

type State = { variant: カーソル状態; label: string | null };
type Action = { type: "SET"; variant: カーソル状態; label?: string } | { type: "RESET" };

const SCALE: Record<カーソル状態, number> = {
  default: 1,
  "hover-link": 2.5,
  "hover-cta": 4,
  "hover-video": 5.5,
  "text-select": 0.5,
  drag: 3,
  disabled: 1,
  hidden: 0,
};

const Ctx = createContext<{ state: State; dispatch: Dispatch<Action> } | null>(null);

const reducer = (s: State, a: Action): State =>
  a.type === "SET" ? { variant: a.variant, label: a.label ?? null } : { variant: "default", label: null };

/** 要素からカーソル状態を導出する（イベント委譲。低頻度なpointeroverでのみ呼ぶ） */
function 状態を導出(target: EventTarget | null): { variant: カーソル状態; label?: string } {
  if (!(target instanceof Element)) return { variant: "default" };
  const 指定 = target.closest<HTMLElement>("[data-cursor]");
  if (指定?.dataset.cursor) {
    return {
      variant: 指定.dataset.cursor as カーソル状態,
      label: 指定.dataset.cursorLabel,
    };
  }
  if (target.closest("[disabled], [aria-disabled='true']")) return { variant: "disabled" };
  if (target.closest("a, button")) return { variant: "hover-link" };
  if (target.closest("p, h1, h2, h3, h4, h5, h6, li, dt, dd, blockquote")) {
    return { variant: "text-select" };
  }
  return { variant: "default" };
}

export function カーソルProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { variant: "default", label: null });
  const [enabled, setEnabled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  // 起動条件（pointer:fineかつhoverあり・reduced-motionでない）
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (any-hover: hover)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  // 位置追従（quickTo・Reactを通さない）＋状態のイベント委譲
  useEffect(() => {
    if (!enabled) return;
    const root = rootRef.current;
    if (!root) return;

    gsap.set(root, { xPercent: -50, yPercent: -50, opacity: 0 });
    const xTo = gsap.quickTo(root, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(root, "y", { duration: 0.35, ease: "power3" });

    let shown = false;
    const onMove = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.set(root, { x: e.clientX, y: e.clientY });
        gsap.to(root, { opacity: 1, duration: 0.2 });
      }
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const onOver = (e: PointerEvent) => {
      const 導出 = 状態を導出(e.target);
      dispatch({ type: "SET", variant: 導出.variant, label: 導出.label });
    };
    const onLeaveWindow = () => dispatch({ type: "SET", variant: "hidden" });
    const onEnterWindow = () => dispatch({ type: "RESET" });

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    document.documentElement.addEventListener("pointerenter", onEnterWindow);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      document.documentElement.removeEventListener("pointerenter", onEnterWindow);
    };
  }, [enabled]);

  // variant切り替え（低頻度・宣言的）
  useEffect(() => {
    if (!enabled || !dotRef.current) return;
    gsap.to(dotRef.current, {
      scale: SCALE[state.variant],
      opacity: state.variant === "disabled" ? 0.3 : 1,
      duration: 0.25,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, [enabled, state.variant]);

  return (
    <Ctx.Provider value={{ state, dispatch }}>
      {children}
      {enabled && (
        <div
          ref={rootRef}
          aria-hidden="true"
          data-cursor-variant={state.variant}
          className="pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-difference"
        >
          <div
            ref={dotRef}
            className="grid size-3 place-items-center rounded-full bg-white will-change-transform"
          >
            {state.label && (
              <span className="text-[3px] font-medium leading-none text-black">{state.label}</span>
            )}
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}

/** 個別コンポーネントから状態を明示制御したいときに使う（通常はdata-cursor属性で足りる） */
export function useCursor() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCursorはカーソルProviderの内側で使う");
  const setCursor = useCallback(
    (variant: カーソル状態, label?: string) => ctx.dispatch({ type: "SET", variant, label }),
    [ctx.dispatch]
  );
  const resetCursor = useCallback(() => ctx.dispatch({ type: "RESET" }), [ctx.dispatch]);
  return { variant: ctx.state.variant, setCursor, resetCursor };
}
