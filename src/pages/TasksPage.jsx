import { useState } from 'react';
import Icon from '../components/Icon';
import TaskList from '../components/TaskList';
import { EmptyState, ErrorState, LoadingState } from '../components/States';

export default function TasksPage({ tasks, status, onRetry, onToggle, onAdd }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const filtered = tasks.filter((task) => {
    const matchesSearch = task.todo
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesStatus =
      filter === 'all' ||
      (filter === 'done' ? task.completed : !task.completed);
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">Робочий простір</div>
          <h1>Завдання</h1>
          <p>Переглядайте, шукайте та оновлюйте завдання.</p>
        </div>
        <button className="button primary" onClick={onAdd}>
          <Icon name="plus" size={19} />
          Нове завдання
        </button>
      </div>
      <div className="filters">
        <div className="search-field">
          <Icon name="search" size={20} />
          <input
            aria-label="Пошук завдань"
            placeholder="Пошук завдань…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div className="filter-buttons" aria-label="Фільтр за статусом">
          {[
            ['all', 'Усі'],
            ['pending', 'У роботі'],
            ['done', 'Виконано'],
          ].map(([value, label]) => (
            <button
              key={value}
              className={filter === value ? 'active' : ''}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {status === 'loading' && <LoadingState />}
      {status === 'error' && <ErrorState onRetry={onRetry} />}
      {status === 'success' && (
        <section className="list-section">
          <div className="section-heading">
            <div>
              <h2>Список завдань</h2>
              <p>Знайдено: {filtered.length}</p>
            </div>
          </div>
          {filtered.length ? (
            <TaskList tasks={filtered} onToggle={onToggle} />
          ) : (
            <EmptyState>За цими умовами завдань немає.</EmptyState>
          )}
        </section>
      )}
    </>
  );
}
