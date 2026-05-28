"use client";

import Link from "next/link";
import type { ReactNode, MouseEventHandler } from "react";
import { IconArrow } from "./icons";

type Color = "pop" | "ink" | "cream";
type Size = "sm" | "md" | "lg";

type CommonProps = {
  children: ReactNode;
  color?: Color;
  arrow?: boolean;
  size?: Size;
  className?: string;
  title?: string;
};

type AsButton = CommonProps & {
  href?: undefined;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
};

type AsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  external?: boolean;
};

type Props = AsButton | AsLink;

const COLOR_CLS: Record<Color, string> = {
  pop: "bg-pop text-cream hover:bg-ink",
  ink: "bg-ink text-cream hover:bg-pop",
  cream: "bg-cream text-ink hover:bg-pop hover:text-cream",
};

const SIZE_CLS: Record<Size, string> = {
  sm: "text-xs px-4 py-2.5",
  md: "text-sm px-5 py-3",
  lg: "text-base px-6 py-3.5",
};

function Inner({ children, arrow }: { children: ReactNode; arrow: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-wide">
      {children}
      {arrow ? (
        <span className="inline-flex items-center justify-center bg-cream/90 text-ink rounded-full w-7 h-7">
          <IconArrow size={14} />
        </span>
      ) : null}
    </span>
  );
}

function squish(el: HTMLElement) {
  el.style.transform = "scale(.95)";
  setTimeout(() => { if (el) el.style.transform = ""; }, 200);
}

export function PillButton(props: Props) {
  const { children, color = "pop", arrow = true, size = "md", className = "", title } = props;
  const cls = `inline-flex items-center rounded-full transition-all duration-300 ease-bounce ${COLOR_CLS[color]} ${SIZE_CLS[size]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const isExternal = props.external ?? /^(https?:|mailto:|tel:)/.test(props.href);
    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => squish(e.currentTarget);
    if (isExternal) {
      return (
        <a href={props.href} target={props.target} rel={props.rel} className={cls} title={title} onClick={handleClick}>
          <Inner arrow={arrow}>{children}</Inner>
        </a>
      );
    }
    return (
      <Link href={props.href} className={cls} title={title} onClick={handleClick}>
        <Inner arrow={arrow}>{children}</Inner>
      </Link>
    );
  }

  const { onClick, type = "button" } = props as AsButton;
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    squish(e.currentTarget);
    onClick?.(e);
  };
  return (
    <button type={type} onClick={handleClick} className={cls} title={title}>
      <Inner arrow={arrow}>{children}</Inner>
    </button>
  );
}
