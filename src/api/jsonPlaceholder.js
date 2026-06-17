const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${path}`);
  }

  return response.status === 204 ? null : response.json();
}

export function getExternalResource(path) {
  return request(path);
}

export function postExternalResource(path, body) {
  return request(path, {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export function putExternalResource(path, body) {
  return request(path, {
    method: 'PUT',
    body: JSON.stringify(body),
  });
}

export function patchExternalResource(path, body) {
  return request(path, {
    method: 'PATCH',
    body: JSON.stringify(body),
  });
}

export function deleteExternalResource(path) {
  return request(path, {
    method: 'DELETE',
  });
}

export async function runRequiredHttpDemo() {
  const groups = {
    GET: [
      getExternalResource('/posts/1'),
      getExternalResource('/users/1'),
      getExternalResource('/todos/1'),
    ],
    POST: [
      postExternalResource('/posts', { title: 'Nowy post', body: 'Tresc testowa', userId: 1 }),
      postExternalResource('/comments', { name: 'Opinia', email: 'student@example.com', body: 'Komentarz' }),
      postExternalResource('/todos', { title: 'Zadanie projektowe', completed: false, userId: 1 }),
    ],
    PUT: [
      putExternalResource('/posts/1', { id: 1, title: 'Pelna aktualizacja 1', body: 'PUT 1', userId: 1 }),
      putExternalResource('/posts/2', { id: 2, title: 'Pelna aktualizacja 2', body: 'PUT 2', userId: 1 }),
      putExternalResource('/posts/3', { id: 3, title: 'Pelna aktualizacja 3', body: 'PUT 3', userId: 1 }),
    ],
    PATCH: [
      patchExternalResource('/posts/1', { title: 'Czesciowa aktualizacja 1' }),
      patchExternalResource('/posts/2', { title: 'Czesciowa aktualizacja 2' }),
      patchExternalResource('/todos/1', { completed: true }),
    ],
    DELETE: [
      deleteExternalResource('/posts/1'),
      deleteExternalResource('/posts/2'),
      deleteExternalResource('/posts/3'),
    ],
  };

  const entries = await Promise.all(
    Object.entries(groups).map(async ([method, promises]) => {
      const results = await Promise.all(promises);
      return [method, results.length];
    }),
  );

  return Object.fromEntries(entries);
}
