type Props = { size?: number };

export function MiniDinerBadge({ size = 22 }: Props) {
  const w = size;
  const h = size;
  return (
    <span
      className="diner-badge inline-flex items-center justify-center rounded-full shrink-0"
      style={{
        width: w,
        height: h,
        background: "repeating-conic-gradient(#D62828 0 25%, #FFFDF7 0 50%) 0 0 / 8px 8px",
        border: "2px solid #1A1F3D",
        boxShadow: "0 2px 0 rgba(0,0,0,.15)",
      }}
      aria-hidden="true"
    />
  );
}
