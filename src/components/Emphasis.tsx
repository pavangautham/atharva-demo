import { Fragment } from "react";
import { parseEmphasis } from "@/lib/text";

/**
 * Renders a data/CMS string, turning *marked words* into the brand's
 * emphasised phrase (italic + bronze by default).
 */
export default function Emphasis({
  text,
  className = "italic text-bronze",
}: {
  text: string;
  /** Classes for the emphasised words. */
  className?: string;
}) {
  return (
    <>
      {parseEmphasis(text).map((seg, i) =>
        seg.emphasis ? (
          <em key={i} className={className}>
            {seg.text}
          </em>
        ) : (
          <Fragment key={i}>{seg.text}</Fragment>
        ),
      )}
    </>
  );
}
