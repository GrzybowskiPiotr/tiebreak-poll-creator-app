import type {PollListItem} from "../../../features/polls/types/poll.types";

import {PillButtonLink} from "../PillButtonLink/PillButtonLink";
import {PillTag} from "../PillTag/PillTag";
import style from "./PollCard.module.css";

interface PollCardProps {
  poll: PollListItem;
  isFeatured?: boolean;
}

export function PollCard({poll, isFeatured}: PollCardProps) {
  const pollCloseDateAndHouers = new Date(poll.close_at);
  const pollCloseDate = pollCloseDateAndHouers.toLocaleDateString();
  const pollCloseHouers = pollCloseDateAndHouers.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <article
      className={`${style.cardContainer} ${isFeatured ? style.needAtention : ""}`}
    >
      {isFeatured && <PillTag text='needs attention' />}
      <div className={style.pollCardHeaderContainer}>
        <div className={style.pollCardHeader}>
          <h2>{poll.title}</h2>
          <p>
            <span>
              <i className='fa-regular fa-calendar-days'></i>
            </span>{" "}
            Closes: {pollCloseDate} at {pollCloseHouers}
          </p>
        </div>
        <p className={style.statusLabel}>{poll.status}</p>
      </div>
      <hr className={style.splitLine} />
      <div className={style.detailsContainer}>
        <div className={style.pollDetials}>
          <p>
            <span>
              <i className='fa-solid fa-signal'></i>
            </span>
            24 voters
          </p>
          <p>
            <span>
              <i className='fa-regular fa-comment'></i>
            </span>
            0 sugestions
          </p>
        </div>
        <PillButtonLink
          variant='outline'
          to={`/polls/${poll.id}`}
          className={style.viewPollButton}
        >
          View poll
        </PillButtonLink>
      </div>
    </article>
  );
}
