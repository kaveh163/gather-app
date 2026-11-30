# React Event

React Event is an event discovery and management app. Visitors can browse recently added events, search for events by title, description, or location, and view details such as the date, time, and venue. Users can also create events, edit existing event information, and delete events.

The frontend is built with React and Vite. React Router handles navigation, and TanStack Query fetches and caches event data. An Express backend provides the API and stores event data in JSON files.

## Run locally

Install and start the backend from the `backend` directory:

```bash
npm install
npm start
```

In a separate terminal, install and start the frontend from the project root:

```bash
npm install
npm run dev
```

The backend listens on port 3000. Vite prints the frontend URL in the terminal when it starts.
