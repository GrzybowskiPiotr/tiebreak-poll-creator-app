import {useParams} from "react-router-dom";

export function PollDetails() {
  const {poll_id} = useParams();

  async function getPollData() {
    const url = `/api/polls/${poll_id}`;
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Feild to get poll data: ${res.status}`);
      }
      const result = await res.json();
      console.log(result);

      return result;
    } catch (error) {
      console.error(`Error while getting data: ${error}`);
    }
  }
  getPollData();
  //pobieranie danych ma odbyać sie za pomocą hooka lun tu jako useEffect!

  return (
    <>
      <h1>PollDetails</h1>
      <p>Poll_id: {poll_id}</p>
    </>
  );
}
