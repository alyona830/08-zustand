'use client';

import css from '@/components/NoteDetails/NoteDetails.module.css';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <div className={css.item}>
          <div className={css.header}>
            <h2>Something went wrong</h2>
          </div>
          <p className={css.content}>{error.message}</p>
          <button type="button" className={css.backBtn} onClick={reset}>
            Try again
          </button>
        </div>
      </div>
    </main>
  );
}
