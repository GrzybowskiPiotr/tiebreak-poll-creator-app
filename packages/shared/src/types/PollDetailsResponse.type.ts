import {PollOptionsSummary} from "@tiebreak/shared";

type PollDetails = {
  id: string;
  title: string;
  max_choices: number;
  close_at: string;
  suggestions_enabled: boolean;
  status: "open" | "closed" | "reopened";
};
export interface PollDetailsResponse extends PollDetails {
  options: PollOptionsSummary[];
}
