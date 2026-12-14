'use client';

import css from '@/components/NotesClient/NotesClient.module.css';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className={css.app}>
      <h2>Something went wrong</h2>
      <p>{error.message}</p>
      <button type="button" className={css.button} onClick={reset}>
        Try again
      </button>
    </div>
  );
}
