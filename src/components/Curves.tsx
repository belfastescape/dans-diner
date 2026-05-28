type Props = { color: string };

export function CurveDownInto({ color }: Props) {
  return (
    <div className="curve-wrap -mb-px" aria-hidden="true">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path d="M0,0 C360,80 1080,80 1440,0 L1440,80 L0,80 Z" fill={color} />
      </svg>
    </div>
  );
}

export function CurveUpInto({ color }: Props) {
  return (
    <div className="curve-wrap -mt-px" aria-hidden="true">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path d="M0,80 C360,0 1080,0 1440,80 L1440,0 L0,0 Z" fill={color} />
      </svg>
    </div>
  );
}
