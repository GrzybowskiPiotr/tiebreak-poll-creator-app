import {useState} from "react";
import type {PollListItem} from "../../../features/polls/types/poll.types";

import {PillTag} from "../PillTag/PillTag";
import style from "./PollCard.module.css";
export function PollCard({poll}: {poll: PollListItem}) {
  const pollCloseDateAndHouers = new Date(poll.close_at);
  const pollCloseDate = pollCloseDateAndHouers.toLocaleDateString();
  const pollCloseHouers = pollCloseDateAndHouers.toLocaleTimeString("pl-PL", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  return (
    <article
      className={`${style.cardContainer} ${poll.needAttention ? style.needAtention : ""}`}
    >
      {poll.needAttention && <PillTag text='needs attention' />}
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

        <p
          className={`${style.openDetailsIcon} ${isDetailsOpen && style.openDetailsIcon_opened}`}
          onClick={() => setIsDetailsOpen(!isDetailsOpen)}
        >
          <i className='fa-solid fa-circle-chevron-down'></i>
        </p>
      </div>
      <section
        className={`${style.details} ${isDetailsOpen && style.detailsOpened}`}
      >
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Veritatis,
        numquam?
      </section>
    </article>
  );
}
