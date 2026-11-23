import { CodeBlock } from "./CodeBlock";
import { HDR_CLASS } from "./snippets";
import {
  DETECT_CSS,
  DETECT_CSS_LEDE,
  DETECT_CSS_TITLE,
  DETECT_JS,
  DETECT_JS_LEDE,
  DETECT_JS_TITLE,
  DETECT_LEDE,
  DETECT_NOTE,
  DETECT_NOTE_TITLE,
  DETECT_SCREEN,
  DETECT_SCREEN_TITLE,
  DETECT_TITLE,
} from "./siteFacts";

export function DetectHdr() {
  return (
    <section id="detect-hdr" className="info detect" aria-labelledby="detect-title">
      <h2 id="detect-title" className={`section-title ${HDR_CLASS}`}>
        {DETECT_TITLE}
      </h2>
      <p className="section-lede">{DETECT_LEDE}</p>

      <h3 className="detect__sub">{DETECT_SCREEN_TITLE}</h3>
      <ul>
        {DETECT_SCREEN.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h3 className="detect__sub">{DETECT_CSS_TITLE}</h3>
      <p>{DETECT_CSS_LEDE}</p>
      <CodeBlock label="CSS" code={DETECT_CSS} />

      <h3 className="detect__sub">{DETECT_JS_TITLE}</h3>
      <p>{DETECT_JS_LEDE}</p>
      <CodeBlock label="JavaScript" code={DETECT_JS} />

      <h3 className="detect__sub">{DETECT_NOTE_TITLE}</h3>
      <p>{DETECT_NOTE}</p>
    </section>
  );
}
