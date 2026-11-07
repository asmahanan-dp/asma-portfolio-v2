/** Splits text into letters so each one can be animated. */
export const Chars = ({ text }: { text: string }) => (
  <>
    {text.split("").map((char, i) => (
      <span
        className={`char${char === "." ? " char-dot" : ""}`}
        key={`${char}-${i}`}
        aria-hidden="true"
      >
        {char}
      </span>
    ))}
  </>
);

/** Each line sits in a mask so it can slide up into view. */
export const Lines = ({ lines }: { lines: { text: string; accent?: boolean }[] }) => (
  <>
    {lines.map((line, i) => (
      <span className="line" key={i}>
        <span className={`line-inner${line.accent ? " accent" : ""}`}>{line.text}</span>
      </span>
    ))}
  </>
);