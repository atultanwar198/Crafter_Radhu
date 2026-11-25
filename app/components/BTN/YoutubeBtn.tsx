
import { faYoutube } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import "./YoutubeBtn.css";

type YoutubeBtnProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> & {
  href: string;
  children?: ReactNode;
  count?: string;
};

export default function YoutubeBtn({
  children = "Subscribe",
  count = "1.2k",
  className = "",
  ...props
}: YoutubeBtnProps) {
  return (
    <a className={`follow-btn ${className}`} {...props}>
      <span className="follow-icon">
        <FontAwesomeIcon icon={faYoutube} className="youtube-icon" />
      </span>

      <span className="follow-text">{children}</span>

      <span className="follow-count">{count}</span>
    </a>
  );
}
