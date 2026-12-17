# Assignment 6 - Post Dashboard

Student: Muhammed Avni Talay
Student ID: 240408022

## File Organization

- index.html: main html entry point for Vite
- package.json: project dependencies and scripts
- src/main.jsx: mounts the App component into the root element
- src/api/postsApi.js: contains the fetchPosts function using the browser Fetch API without any React or UI logic
- src/reducer/postsReducer.js: defines initialState and pure postsReducer handling FETCH_START, FETCH_SUCCESS and FETCH_ERROR
- src/components/Post.jsx: presentational component that renders a single post title and body
- src/components/PostList.jsx: pure render component that maps over posts and renders Post components with stable keys
- src/components/FilterForm.jsx: controlled form input used to filter posts by title
- src/App.jsx: manages async state with useReducer, triggers fetching on mount with useEffect and cleanup, stores filter text in useState, derives filtered posts during render and handles loading, error and empty states
- README.md: short notes about file organization and challenges

## How to Run

1. Run npm install
2. Run npm run dev
3. Open the localhost link shown in the terminal

## Challenges Faced

- Separating the data fetching logic in postsApi.js from the reducer and UI components so each file has a single responsibility.
- Handling useEffect cleanup with a cancellation flag so state updates do not run after unmount, especially under React StrictMode.
- Avoiding extra state or a second useEffect for filtering by computing filteredPosts directly during render as derived state.
- Making sure loading, error and empty states do not overlap in the UI.