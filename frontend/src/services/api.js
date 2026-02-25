const BASE = 'https://jsonplaceholder.typicode.com';

export const api = {
  getPosts: () => {
    return fetch(`${BASE}/posts?_limit=12`).then((r) => {
      return r.json();
    });
  },

  getPost: (id) => {
    return fetch(`${BASE}/posts/${id}`).then((r) => {
      return r.json();
    });
  },

  getUsers: () => {
    return fetch(`${BASE}/users`).then((r) => {
      return r.json();
    });
  },

  getAlbums: () => {
    return fetch(`${BASE}/albums?_limit=12`).then((r) => {
      return r.json();
    });
  },

  getTodos: () => {
    return fetch(`${BASE}/todos?_limit=10`).then((r) => {
      return r.json();
    });
  },

  getComments: () => {
    return fetch(`${BASE}/comments?_limit=10`).then((r) => {
      return r.json();
    });
  },
};