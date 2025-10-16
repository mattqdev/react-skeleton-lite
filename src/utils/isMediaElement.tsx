import { ReactElement } from "react";

/**
 * Determina se un elemento è "media" che va sostituito con un blocco.
 */
export default function isMediaElement(el: ReactElement): boolean {
  const type = el.type as any;
  if (typeof type === "string") {
    return ["img", "video", "canvas", "svg", "picture"].includes(type);
  }
  // Per componenti custom, possiamo decidere in base a prop note (es. role="img")
  const role = (el.props && el.props.role) || undefined;
  return role === "img";
}