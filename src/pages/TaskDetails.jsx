import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getTodo } from '../api/todos';
import Icon from '../components/Icon';
import { ErrorState, LoadingState } from '../components/States';
import NotFound from './NotFound';

export default function TaskDetails(props) {
  const { id } = useParams();
  return <DetailsContent key={id} id={id} {...props} />;
}

function DetailsContent({
  id,
  localTasks,
  changes,
  deleted,
  onToggle,
  onDelete,
}) {
  const navigate = useNavigate();
  const isLocal = id.startsWith('local-');
  const localTask = localTasks.find((task) => task.id === id);
  const unavailable = isLocal
    ? !localTask
    : !/^\d+$/.test(id) || deleted.includes(Number(id));
  const [request, setRequest] = useState({ status: 'loading', task: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (isLocal || unavailable) return;
    const controller = new AbortController();
    getTodo(id, controller.signal)
      .then((task) => setRequest({ status: 'success', task }))
      .catch((error) => {
        if (error.name !== 'AbortError')
          setRequest({
            status: error.status === 404 ? 'missing' : 'error',
            task: null,
          });
      });
    return () => controller.abort();
  }, [id, isLocal, unavailable, attempt]);

  if (unavailable || request.status === 'missing') return <NotFound />;
  if (!isLocal && request.status === 'loading') return <LoadingState />;
  if (!isLocal && request.status === 'error')
    return (
      <ErrorState
        onRetry={() => {
          setRequest({ status: 'loading', task: null });
          setAttempt((value) => value + 1);
        }}
      />
    );

  const task = isLocal
    ? localTask
    : { ...request.task, completed: changes[id] ?? request.task.completed };

  function handleDelete() {
    onDelete(task.id);
    navigate('/tasks');
  }

  return (
    <>
      <Link className="back-link" to="/tasks">
        <Icon name="back" size={18} />
        До списку завдань
      </Link>
      <div className="page-heading">
        <div>
          <div className="eyebrow">Деталі</div>
          <h1>Завдання</h1>
          <p>Інформація та дії із завданням.</p>
        </div>
      </div>
      <article className="detail-card">
        <span className={`status-pill ${task.completed ? 'done' : 'pending'}`}>
          <span />
          {task.completed ? 'Виконано' : 'У роботі'}
        </span>
        <h2>{task.todo}</h2>
        <p className="detail-meta">
          {isLocal ? 'Власне завдання' : `Завдання API · ID ${task.id}`}
        </p>
        <div className="detail-actions">
          <button
            className="button primary"
            onClick={() => onToggle(task.id, !task.completed)}
          >
            <Icon name="checkCircle" size={19} />
            {task.completed ? 'Повернути в роботу' : 'Позначити виконаним'}
          </button>
          <button className="button danger" onClick={handleDelete}>
            <Icon name="trash" size={18} />
            Видалити
          </button>
        </div>
      </article>
    </>
  );
}
