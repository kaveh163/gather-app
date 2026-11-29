import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import Modal from "../UI/Modal.jsx";
import EventForm from "./EventForm.jsx";
import { createNewEvent } from "../../util/http.js";
import ErrorBlock from "../UI/ErrorBlock.jsx";
import { queryClient } from "../../util/http.js";

export default function NewEvent() {
  const navigate = useNavigate();
  // the idea with mutations is not to cache response data, because they are primarily about changing something in the backend.
  // not about getting and saving data in the frontend.
  // mutate is a function we can use anywhere in this component to actually send the request.
  // useMutation does not send this request once this component is rendered
  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: createNewEvent,
    
    // a function which get's executed once this mutation succeeded
    onSuccess: () => {
      // to invalidate the query, the data is outdated, mark as stale and refetch the data from events
      // invalidate any query which the queryKey starts with events.
      // if we add exact to true, only invalidated the queries with exactly that queryKey
      queryClient.invalidateQueries({
        queryKey: ['events'],
        // exact: true
      });
      navigate("/events");
    }
  });

  function handleSubmit(formData) {
    mutate({ event: formData });
    // without success we instantly navigate away, even if the mutation fails
    // navigate("/events");
  }

  return (
    <Modal onClose={() => navigate("../")}>
      <EventForm onSubmit={handleSubmit}>
        {isPending && "Submitting..."}
        {!isPending &&  <>
          <Link to="../" className="button-text">
            Cancel
          </Link>
          <button type="submit" className="button">
            Create
          </button>
        </>}
      </EventForm>
      {isError && <ErrorBlock title="Failed to create event." message={error.info?.message || "Failed to create event. Please check your inputs and try again later"}/>}
    </Modal>
  );
}
