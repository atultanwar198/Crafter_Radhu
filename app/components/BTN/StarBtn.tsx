
import Link from "next/link";
import { Star } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import "./StarBtn.css";

type StarBtnProps = Omit<ComponentProps<typeof Link>, "children"> & {
  children?: ReactNode;
};

export default function StarBtn({
  children = "Button",
  className = "",
  ...props
}: StarBtnProps) {
  return (
    <Link className={`star-button ${className}`} {...props}>
      <span className="button-text">{children}</span>

      <Star className="star star-1" />
      <Star className="star star-2" />
      <Star className="star star-3" />
      <Star className="star star-4" />
      <Star className="star star-5" />
      <Star className="star star-6" />
    </Link>
  );
}
