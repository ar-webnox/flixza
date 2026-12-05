import { useId } from "react";

/** useId() output sanitised so it is safe inside url(#...) references. */
export function useSvgId(): string {
  return "f" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
}
