import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary";

const variantClass: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
};

type LinkProps = ComponentProps<typeof Link> & { variant?: Variant };

export function ButtonLink({ variant = "primary", className = "", ...props }: LinkProps) {
  return <Link className={`${variantClass[variant]} ${className}`.trim()} {...props} />;
}

type AnchorProps = ComponentProps<"a"> & { variant?: Variant };

export function ButtonAnchor({ variant = "primary", className = "", ...props }: AnchorProps) {
  return <a className={`${variantClass[variant]} ${className}`.trim()} {...props} />;
}
