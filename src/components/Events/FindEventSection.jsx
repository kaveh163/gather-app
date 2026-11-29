import { useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchEvents } from "../../util/http";
import LoadingIndicator from "../UI/LoadingIndicator";
import ErrorBlock from "../UI/ErrorBlock";
import EventItem from "./EventItem";
export default function FindEventSection() {
  const searchElement = useRef();
  const [searchTerm, setSearchTerm] = useState();
  const { data, isLoading, isError, error } = useQuery({
    // if we set queryKey to 'events' only react-query uses the cached data from the other query
    // by constructing query keys dynamically, react query can cache and reuse different data for different keys based on the same query. the other key should be dynamic because it should be the search term which we are looking.
    queryKey: ["events", { searchTerm: searchTerm }],
    // since we are passing data to fetchEvents we should wrap it with a function
    queryFn: ({signal, queryKey}) => fetchEvents({signal, ...queryKey[1]}),
    // if we set to true the request will be sent, and if not set the request won't be sent.
    // if the query is undefined initially, react-query treats it as pending
    enabled: searchTerm !== undefined
  });
  function handleSubmit(event) {
    event.preventDefault();
    setSearchTerm(searchElement.current.value);
  }
  let content = <p>Please enter a search term and to find events.</p>;
  // difference between isLoading and isPending: isLoading will not be true if the query is disabled.
  if (isLoading) {
    content = <LoadingIndicator />;
  }
  if (isError) {
    content = (
      <ErrorBlock
        title="An error occurred"
        message={error.info?.message || "Failed to fetch events."}
      />
    );
  }
  if (data) {
    content = (
      <ul className="events-list">
        {data.map(event => {
          return <li key={event.id}>
            <EventItem event={event}/>
          </li>
        })}
      </ul>
    )
  }
  return (
    <section className="content-section" id="all-events-section">
      <header>
        <h2>Find your next event!</h2>
        <form onSubmit={handleSubmit} id="search-form">
          <input
            type="search"
            placeholder="Search events"
            ref={searchElement}
          />
          <button>Search</button>
        </form>
      </header>
      {content}
    </section>
  );
}
