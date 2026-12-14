import css from './Home.module.css';

export default function Loading() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Loading...</h1>
      </div>
    </main>
  );
}
