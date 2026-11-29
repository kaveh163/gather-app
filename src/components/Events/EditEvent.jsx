import {
  Link,
  redirect,
  useNavigate,
  useParams,
  useSubmit,
  useNavigation,
} from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Modal from "../UI/Modal.jsx";
import EventForm from "./EventForm.jsx";
import { fetchEvent, updateEvent, queryClient } from "../../util/http.js";

import ErrorBlock from "../UI/ErrorBlock.jsx";

export default function EditEvent() {
  // to programatically navigate to a different page
  const navigate = useNavigate();
  // state: what the current navigation state of react router is, for example if we are submitting data
  const { state } = useNavigation();
  const submit = useSubmit();
  const params = useParams();
  // omit the isPending, since we are using loader
  const { data, isError, error } = useQuery({
    // the same cached data for EventDetails is used for EditEvent
    queryKey: ["events", params.id],
    queryFn: ({ signal }) => fetchEvent({ id: params.id, signal }),
    staleTime: 10000
  });

  function handleSubmit(formData) {
    // we should make sure that the form is actually submitted, so that the action function is triggered
    // to programatically submit a form. the first value is the data to submit
    submit(formData, { method: "PUT" });
  }

  function handleClose() {
    navigate("../");
  }
  let content;

  // no isPending here because of using loader
  if (isError) {
    content = (
      <>
        <ErrorBlock
          title="Failed to load event"
          message={
            error.info?.message ||
            "failed to load event. Please check your inputs and try again later"
          }
        />
        <div className="form-actions">
          <Link to="../" className="button">
            Okay
          </Link>
        </div>
      </>
    );
  }
  if (data) {
    content = (
      <EventForm inputData={data} onSubmit={handleSubmit}>
        {state === "submitting" ? (
          <p>Sending data...</p>
        ) : (
          <>
            <Link to="../" className="button-text">
              Cancel
            </Link>
            <button type="submit" className="button">
              Update
            </button>
          </>
        )}
      </EventForm>
    );
  }
  return <Modal onClose={handleClose}>{content}</Modal>;
}
// tell React Router to execute this function before it actually loads and renders this component
// fetch the data, before the component renders to the screen
export function loader({ params }) {
  // we don't load data through useQuery, and since we are out of the component, directly with the
  // help of the queryClient.
  // fetchQuery: to trigger a query programitically
  // takes the same configuration object
  // we don't omit the useQuery code, since we our using fetchQuery here in the loader,
  // react query will go ahead and send that request and then store that data in the cache,
  // therefore when useQuery is executed in the component, the cached data will be used.
  // and we keep the advantages react query offers, for example if we tab out of this window and then
  // come back to it later, it triggers a behind the scenes fetch to look for updated data.
  return queryClient.fetchQuery({
    queryKey: ["events", params.id],
    queryFn: ({ signal }) => fetchEvent({ id: params.id, signal }),
  });
}
// request: information about the submitted form
// we should make sure that the form is actually submitted, so that the action function is triggered
export async function action({ request, params }) {
  const formData = await request.formData();
  const updatedEventData = Object.fromEntries(formData);
  // we should await this, so only to continue when this process is completed
  await updateEvent({ id: params.id, event: updatedEventData });
  // report the cache as stale and refetch. Invalidate the queries that are effected by this update
  await queryClient.invalidateQueries(["events"]);
  return redirect("../");
}
