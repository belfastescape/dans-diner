type Props = { pre: string; script: string; post?: string; blurb?: string };

export function PageHeader({ pre, script, post, blurb }: Props) {
  return (
    <section className="bg-sun pt-12 md:pt-20 pb-12 md:pb-16">
      <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
        <h1
          className="font-display uppercase leading-[0.95] text-5xl md:text-7xl lg:text-[6rem]"
          style={{ textWrap: "balance" }}
        >
          {pre}{" "}
          <span className="font-script text-pop inline-block" style={{ transform: "rotate(-4deg)" }}>
            {script}
          </span>
          {post ? <span> {post}</span> : null}
        </h1>
        {blurb ? (
          <p className="mt-5 text-ink/75 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">{blurb}</p>
        ) : null}
      </div>
    </section>
  );
}
