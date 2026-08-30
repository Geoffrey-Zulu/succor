import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import styles from "./Btn.module.css";

export type BtnVariant = "primary" | "secondary" | "ghost";

interface BtnOwnProps {
  variant?: BtnVariant;
  children?: ReactNode;
  className?: string;
}

type BtnAsButton = BtnOwnProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type BtnAsAnchor = BtnOwnProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type BtnProps = BtnAsButton | BtnAsAnchor;

const variantClass: Record<BtnVariant, string> = {
  primary: styles.primary,
  secondary: styles.secondary,
  ghost: styles.ghost,
};

/** Renders an <a> when given an href, a <button> otherwise. */
export function Btn({ variant = "secondary", className, ...rest }: BtnProps) {
  const classes = [styles.btn, variantClass[variant], className]
    .filter(Boolean)
    .join(" ");

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest;
    return <a href={href} className={classes} {...anchorRest} />;
  }

  const { type = "button", ...buttonRest } = rest as BtnAsButton;
  return <button type={type} className={classes} {...buttonRest} />;
}
