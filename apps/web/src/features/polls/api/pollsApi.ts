import type {CreatePollPayload, PollListItem} from "../types/poll.types";

export function getPolls(): Promise<PollListItem[]> {
  const url = "/api/polls";

  return fetch(url).then((res) => {
    if (!res.ok) {
      throw new Error(`Resposnse status: ${res.status}`);
    }
    return res.json() as Promise<PollListItem[]>;
  });
}

export function sendPoll(data: CreatePollPayload) {
  const url = "/api/polls";

  return fetch(url, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data),
  }).then((res) => {
    if (!res.ok) {
      throw new Error(`Response status: ${res.status}`);
    }
    return res.json();
  });
}

export function getPollDetails(poll_id: string) {
  const url = `/api/polls/${poll_id}`;
}
