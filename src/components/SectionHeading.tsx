type Props = {
  pre?: string;
  script?: string;
  post?: string;
  align?: "center" | "left";
  size?: "md" | "lg" | "xl";
  className?: string;
};

const SIZE_CLS = {
  md: "text-4xl md:text-5xl",
  lg: "text-5xl md:text-6xl",
  xl: "text-5xl md:text-7xl lg:text-[5.5rem]",
} as const;

export function SectionHeading({ pre, script, post, align = "center", size = "xl", className = "" }: Props) {
  const alignCls = align === "left" ? "text-left" : "text-center";
  return (
    <h2
      className={`font-display uppercase leading-[0.95] ${SIZE_CLS[size]} ${alignCls} ${className}`}
      style={{ textWrap: "balance" }}
    >
      {pre ? <span>{pre} </span> : null}
      {script ? (
        <span className="font-script text-pop inline-block" style={{ transform: "rotate(-3deg)" }}>
          {script}
        </span>
      ) : null}
      {post ? <span> {post}</span> : null}
    </h2>
  );
}
