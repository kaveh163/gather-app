
import { useQuery } from '@tanstack/react-query';
import LoadingIndicator from '../UI/LoadingIndicator.jsx';
import ErrorBlock from '../UI/ErrorBlock.jsx';
import EventItem from './EventItem.jsx';
import { fetchEvents } from '../../util/http.js';
export default function NewEventsSection() {
  // a custom hook from react-query
  // isError would be true if we have an error response. could which is used to fetch, should throw an error
  // error contains the error message
  const {data, isPending, isError, error} = useQuery({
    // internally used by tanstack query to cache that data yielded by that request
    // so the response from that request could be used in future if you are trying to send that request again
    // an array of values which are internally stored by react query, so when ever you are using a similar array of similar values
    // react query sees that and is able to reuse existing data
    // the values can be of any types like object
    // we set this max so that we can have a dedicated queryKey for this query
    queryKey: ['events', {max: 3}],
    // queryFn needs a function that returns a promise 
    // we can directly get the queryKey from queryFn
    queryFn: ({signal, queryKey}) => fetchEvents({signal, ...queryKey[1]}),
    // after which time react query will send such a behind the scenes request to get the updated data if it found data in the cache.
    // default is zero, it will use data from the cache, but then it always also send such a behind the scenes request to get updated data. in milliseconds
    staleTime: 5000,
    // garbage collection time. how long the data in the cache will be kept around. the default here is 5 minutes.
    // the cached data would be kept around for half a minute and there after it would be discarded.
    // so there after if this component needs to render again, there would be no cached data and therefore React Query would always
    // need to send a new request to get some data before it can show anything.
    //  How long unused cached data is kept in memory
    gcTime: 1000
  })

  let content;

  if (isPending) {
    content = <LoadingIndicator />;
  }

  if (isError) {
    content = (
      <ErrorBlock title="An error occurred" message={error.info?.message || 'Failed to fetch events.'} />
    );
  }

  if (data) {
    content = (
      <ul className="events-list">
        {data.map((event) => (
          <li key={event.id}>
            <EventItem event={event} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section className="content-section" id="new-events-section">
      <header>
        <h2>Recently added events</h2>
      </header>
      {content}
    </section>
  );
}
