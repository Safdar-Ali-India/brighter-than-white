import { HDR_CLASS } from "./snippets";
import { AUTHOR, GITHUB_URL, PROFILE_URL } from "./siteFacts";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="footer">
      <p>
        <span className={`footer__mark ${HDR_CLASS}`}>Brighter Than White</span> · © {year} {AUTHOR} ·{" "}
        <a href={PROFILE_URL} target="_blank" rel="noopener noreferrer">
          Profile
        </a>{" "}
        ·{" "}
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </p>
    </footer>
  );
}
