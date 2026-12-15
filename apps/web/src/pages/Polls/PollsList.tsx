import {NewPollCta} from "../../components/ui/NewPollCta/NewPollCta";
import {PollCard} from "../../components/ui/PollCard/PollCard";
import {ErrorState} from "../../features/feedback/components/ErrorState/ErrorState";
import {LoadingState} from "../../features/feedback/components/LoadingState/LoadingState";
import {usePolls} from "../../features/polls/hooks/usePolls";
import {authClient} from "../../lib/auth-client";
import style from "./PollList.module.css";

export function PollsList() {
  const {data} = authClient.useSession();
  const userId = data?.user.id;

  const polls = usePolls(userId);

  if (polls.isPending) {
    return <LoadingState variant='overlay'>Loading polls...</LoadingState>;
  }

  if (polls.isError) {
    return (
      <ErrorState
        variant='generic'
        message={polls.error.message}
        dismissedAction={[
          {
            label: "OK",
            variant: "primary",
            onclick: () => console.log("click"),
          },
        ]}
      ></ErrorState>
    );
  }

  return (
    <div className={style.pollListContainer}>
      <h2>Your polls</h2>
      <br />
      <p>Manage your polls, check voters and handle sugestions.</p>
      <br />
      Filter coponent
      <br />
      {polls.data.length === 0 ? (
        <div>
          <h3>You haven't created any polls yet.</h3>
        </div>
      ) : (
        <ul>
          {polls.data.map((poll, i) => {
            let isFeatured = false;
            if (i == 0) {
              isFeatured = true;
            }

            return (
              <li key={poll.id}>
                <PollCard poll={poll} isFeatured={isFeatured} />
              </li>
            );
          })}
        </ul>
      )}
      <NewPollCta />
    </div>
  );
}
