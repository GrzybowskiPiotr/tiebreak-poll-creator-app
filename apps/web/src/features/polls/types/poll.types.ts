export interface CreatePollPayload {
  title: string;
  pollType: "single" | "multiple";
  closeAt: string;
  options: {name: string}[];
  suggestionsEnabled: boolean;
}

export type PollListItem = {
  id: string;
  title: string;
  max_choices: number;
  close_at: string;
  suggestions_enabled: boolean;
  status: "open" | "closed" | "reopened";
  needAttention?: boolean;
};
