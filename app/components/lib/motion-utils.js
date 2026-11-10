"use client";
import { useEffect, useLayoutEffect, useRef } from "react";

/** `useLayoutEffect` in the browser, `useEffect` during server rendering. */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Create a value once and keep it for the component's lifetime. */
export function useConstant(create) {
  const ref = useRef(null);
  if (ref.current === null) ref.current = create();
  return ref.current;
}
