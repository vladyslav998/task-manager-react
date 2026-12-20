import { Link } from 'react-router-dom';
import Icon from './Icon';

export default function TaskList({ tasks, onToggle }) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li className="task-row" key={task.id}>
          <button
            className={`task-check ${task.completed ? 'checked' : ''}`}
            type="button"
            onClick={() => onToggle(task.id, !task.completed)}
            aria-label={`${task.completed ? 'Позначити невиконаним' : 'Позначити виконаним'}: ${task.todo}`}
            aria-pressed={task.completed}
          >
            {task.completed && <Icon name="check" size={15} />}
          </button>
          <Link className="task-title" to={`/tasks/${task.id}`}>
            {task.todo}
          </Link>
          <span
            className={`status-pill ${task.completed ? 'done' : 'pending'}`}
          >
            <span />
            {task.completed ? 'Виконано' : 'У роботі'}
          </span>
          <Link
            className="row-arrow"
            to={`/tasks/${task.id}`}
            aria-label={`Деталі: ${task.todo}`}
          >
            <Icon name="arrow" size={18} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
