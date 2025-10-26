export const storage = {
  setItem: (key: string, value: string) => {
    localStorage.setItem(key, value);
  },

  getItem: (key: string) => {
    return localStorage.getItem(key);
  },

  removeItem: (key: string) => {
    localStorage.removeItem(key);
  },

  clear: () => {
    localStorage.clear();
  },
};

export const saveUserSession = (user: any) => {
  storage.setItem('user', JSON.stringify(user));
};

export const getUserSession = () => {
  const user = storage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const clearUserSession = () => {
  storage.removeItem('user');
};

export const saveExamResults = (results: any) => {
  storage.setItem('examResults', JSON.stringify(results));
};

export const getExamResults = () => {
  const results = storage.getItem('examResults');
  return results ? JSON.parse(results) : null;
};
