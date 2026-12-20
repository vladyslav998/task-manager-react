const API_URL = import.meta.env.VITE_API_URL || 'https://dummyjson.com';

async function getJson(path, signal) {
  const response = await fetch(`${API_URL}${path}`, { signal });
  if (!response.ok) {
    const error = new Error(`Помилка запиту (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export async function getTodos(signal) {
  const data = await getJson('/todos?limit=30', signal);
  return data.todos;
}

export function getTodo(id, signal) {
  return getJson(`/todos/${encodeURIComponent(id)}`, signal);
}
