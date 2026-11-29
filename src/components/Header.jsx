import { useIsFetching } from "@tanstack/react-query";
export default function Header({ children }) {
  // to find out whether react query is fetching somewhere in the application or not.
  // fetching is a number that will be 0 if react query is not fetching any datan anywhere in the application.
  // or a higher number if react query is fetching data

  const fetching = useIsFetching();
  return (
    <>
      <div id="main-header-loading">
        {fetching > 0 && <progress/>}
        
      </div>
      <header id="main-header">
        <div id="header-title">
          <h1>React Events</h1>
        </div>
        <nav>{children}</nav>
      </header>
    </>
  );
}
