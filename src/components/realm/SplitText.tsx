interface SplitTextProps {
  text: string;
  mode?: "chars" | "words";
  className?: string;
}

/** Masked fragments for per-character or per-word rises. Full text stays available to AT. */
export default function SplitText({ text, mode = "words", className = "" }: SplitTextProps) {
  const parts = mode === "chars" ? Array.from(text) : text.split(" ");
  return (
    <span className={`realm-split realm-split--${mode} ${className}`} aria-label={text}>
      {parts.map((part, index) => (
        <span className="realm-split__m" aria-hidden="true" key={`${part}-${index}`}>
          <span className="realm-split__i">{part === " " ? "\u00A0" : part}</span>
        </span>
      ))}
    </span>
  );
}
