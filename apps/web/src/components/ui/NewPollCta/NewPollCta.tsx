import {PillButtonLink} from "../PillButtonLink/PillButtonLink";
import style from "./NewPollCta.module.css";
import ctaImage from "/images/tiebreak-cta-illustration.png";
export function NewPollCta() {
  return (
    <article className={style.newPollCtacontainer}>
      <div>
        <img src={ctaImage} alt='' />
      </div>
      <div className={style.ctaContent}>
        <h2>Want to create another poll?</h2>
        <p>
          Ket the crew suggest ideas and vote for
          <br /> what matters.
        </p>

        <PillButtonLink to='new' variant='outline'>
          + Create Poll
        </PillButtonLink>
      </div>
    </article>
  );
}
