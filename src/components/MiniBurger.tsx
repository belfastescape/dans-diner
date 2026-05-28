type Props = { size?: number };

export function MiniBurger({ size = 22 }: Props) {
  const w = size;
  const h = size * 0.85;
  return (
    <span className="burger-mini inline-block relative" style={{ width: w, height: h }} aria-hidden="true">
      <span className="bun-top absolute left-0 right-0 top-0 h-[34%] rounded-t-full" style={{ background: "#F2B632", boxShadow: "inset 0 -2px 0 rgba(0,0,0,.15)" }}>
        <span className="absolute left-[24%] top-[34%] w-[6%] h-[12%] rounded-full bg-[#FFF6D9]" />
        <span className="absolute left-[55%] top-[20%] w-[6%] h-[12%] rounded-full bg-[#FFF6D9]" />
        <span className="absolute left-[72%] top-[42%] w-[6%] h-[12%] rounded-full bg-[#FFF6D9]" />
      </span>
      <span className="patty absolute left-[-4%] right-[-4%] top-[36%] h-[26%] rounded-md" style={{ background: "#5A3220", boxShadow: "inset 0 1px 0 rgba(255,255,255,.15)" }}>
        <span className="absolute left-0 right-0 top-[42%] h-[18%]" style={{ background: "#B8D85D" }} />
      </span>
      <span className="bun-bottom absolute left-0 right-0 bottom-0 h-[28%] rounded-b-md" style={{ background: "#E5A82E", boxShadow: "inset 0 2px 0 rgba(0,0,0,.15)" }} />
    </span>
  );
}
