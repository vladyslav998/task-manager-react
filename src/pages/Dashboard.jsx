import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import TaskList from '../components/TaskList';
import { EmptyState, ErrorState, LoadingState } from '../components/States';

export default function Dashboard({ tasks, status, onRetry, onToggle, onAdd }) {
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;
  const stats = [
    {
      label: 'Усього завдань',
      value: tasks.length,
      icon: 'stack',
      color: 'mint',
    },
    { label: 'У роботі', value: pending, icon: 'clock', color: 'amber' },
    { label: 'Виконано', value: completed, icon: 'checkCircle', color: 'blue' },
  ];

  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">Робочий простір</div>
          <h1>Огляд завдань</h1>
          <p>Стежте за прогресом і керуйте своїми завданнями.</p>
        </div>
        <button className="button primary" onClick={onAdd}>
          <Icon name="plus" size={19} />
          Нове завдання
        </button>
      </div>
      {status === 'loading' && <LoadingState />}
      {status === 'error' && <ErrorState onRetry={onRetry} />}
      {status === 'success' && (
        <>
          <section className="progress-panel" aria-labelledby="progress-title">
            <div className="progress-copy">
              <div className="progress-kicker">
                <Icon name="target" size={17} />
                Загальний прогрес
              </div>
              <h2 id="progress-title">Кожен крок має значення</h2>
              <p>
                Виконано {completed} з {tasks.length} завдань
              </p>
            </div>
            <div
              className="progress-ring"
              style={{ '--progress': `${progress}%` }}
              aria-label={`Прогрес: ${progress}%`}
            >
              <span>
                {progress}
                <small>%</small>
              </span>
            </div>
          </section>
          <section className="stats-grid" aria-label="Статистика завдань">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <span className={`stat-icon ${stat.color}`}>
                  <Icon name={stat.icon} size={22} />
                </span>
                <div>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </section>
          <section className="list-section">
            <div className="section-heading">
              <div>
                <h2>Останні завдання</h2>
                <p>Швидкий доступ до ваших завдань</p>
              </div>
              <Link className="text-link" to="/tasks">
                Усі завдання <Icon name="arrowRight" size={17} />
              </Link>
            </div>
            {tasks.length ? (
              <TaskList tasks={tasks.slice(0, 5)} onToggle={onToggle} />
            ) : (
              <EmptyState />
            )}
          </section>
        </>
      )}
    </>
  );
}
