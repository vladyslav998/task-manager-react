import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

export default function AddTaskDialog({ onClose, onAdd }) {
  const dialog = useRef(null);
  const [title, setTitle] = useState('');

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim());
    onClose();
  }

  return (
    <dialog ref={dialog} className="task-dialog" onCancel={onClose}>
      <div className="dialog-heading">
        <h2>Нове завдання</h2>
        <button
          className="icon-button"
          type="button"
          aria-label="Закрити"
          onClick={onClose}
        >
          <Icon name="close" />
        </button>
      </div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="task-name">Назва завдання</label>
        <input
          id="task-name"
          autoFocus
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={160}
          placeholder="Що потрібно зробити?"
          required
        />
        <div className="dialog-actions">
          <button className="button secondary" type="button" onClick={onClose}>
            Скасувати
          </button>
          <button
            className="button primary"
            type="submit"
            disabled={!title.trim()}
          >
            Додати
          </button>
        </div>
      </form>
    </dialog>
  );
}
