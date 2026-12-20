export function LoadingState() {
  return (
    <div className="state-box" role="status">
      <span className="spinner" />
      Завантажуємо завдання…
    </div>
  );
}

export function ErrorState({
  onRetry,
  message = 'Не вдалося завантажити завдання.',
}) {
  return (
    <div className="state-box" role="alert">
      <p>{message}</p>
      <button className="button secondary" onClick={onRetry}>
        Спробувати ще
      </button>
    </div>
  );
}

export function EmptyState({ children = 'Завдань поки немає.' }) {
  return <div className="state-box empty-state">{children}</div>;
}
