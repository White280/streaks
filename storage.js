/* Thin localStorage wrapper holding one versioned JSON blob. */
const Store = (() => {
  const KEY = 'habitTracker.v1';
  const DEFAULT = { version: 1, habits: [], log: {} };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return structuredClone(DEFAULT);
      const data = JSON.parse(raw);
      // shallow sanity + forward-compat migration hook
      if (!data.habits) data.habits = [];
      if (!data.log) data.log = {};
      data.version = 1;
      return data;
    } catch (e) {
      console.warn('Store load failed, resetting', e);
      return structuredClone(DEFAULT);
    }
  }

  function save(data) {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Store save failed', e);
    }
  }

  return { load, save, KEY };
})();
