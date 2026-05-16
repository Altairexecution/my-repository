import { attendanceSessions, classes, departments, students, teachers } from "@/data/mockData";

const seed = {
  students,
  teachers,
  departments,
  classes,
  attendance_sessions: attendanceSessions,
  attendance_records: [],
  reports: []
};

function readCollection(name) {
  const value = localStorage.getItem(`smartattend:${name}`);
  if (!value) {
    localStorage.setItem(`smartattend:${name}`, JSON.stringify(seed[name] || []));
    return seed[name] || [];
  }
  return JSON.parse(value);
}

function writeCollection(name, value) {
  localStorage.setItem(`smartattend:${name}`, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("smartattend:data", { detail: { collection: name } }));
}

export const localStore = {
  list(name) {
    return readCollection(name);
  },
  create(name, payload) {
    const item = { id: payload.id || crypto.randomUUID(), ...payload, createdAt: new Date().toISOString() };
    writeCollection(name, [item, ...readCollection(name)]);
    return item;
  },
  update(name, id, payload) {
    const rows = readCollection(name).map((item) =>
      item.id === id ? { ...item, ...payload, updatedAt: new Date().toISOString() } : item
    );
    writeCollection(name, rows);
    return rows.find((item) => item.id === id);
  },
  remove(name, id) {
    writeCollection(
      name,
      readCollection(name).filter((item) => item.id !== id)
    );
  },
  reset() {
    Object.keys(seed).forEach((key) => writeCollection(key, seed[key]));
  }
};
