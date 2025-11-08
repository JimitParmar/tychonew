import { useState, useEffect } from 'react';

function useMediaQuery(query: string): boolean {
  // 1. THE FIX (Part 1):
  // Set the initial state to ALWAYS be 'false' to match the server.
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    // This code now runs *only* on the client, *after* hydration.
    const media = window.matchMedia(query);

    // 2. THE FIX (Part 2):
    // We must set the state to the *correct* value on mount,
    // not just on changes, to trigger a re-render.
    setMatches(media.matches);

    // This part was already correct:
    const listener = () => {
      setMatches(media.matches);
    };

    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [query]); // Re-run if the query string changes

  return matches;
}

export default useMediaQuery;