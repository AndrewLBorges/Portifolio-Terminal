const STORAGE_KEY = 'last-visit';

/** When this browser last opened the site, or null the first time. */
export const loadLastVisit = (): Date | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const date = new Date(saved ?? '');
    return Number.isNaN(date.getTime()) ? null : date;
  } catch {
    return null;
  }
};

export const saveVisit = () => {
  try {
    localStorage.setItem(STORAGE_KEY, new Date().toISOString());
  } catch {
    // Every visit will look like the first
  }
};
