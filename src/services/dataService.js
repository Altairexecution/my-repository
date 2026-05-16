import { firestoreApi, hasFirebaseConfig } from "@/lib/firebase";
import { localStore } from "@/services/storage";
import { getBrowserMetadata } from "@/lib/utils";

const useFirebase = hasFirebaseConfig;

export async function listCollection(name) {
  if (useFirebase) {
    return firestoreApi.list(name);
  }
  return localStore.list(name);
}

export async function createItem(name, payload) {
  if (useFirebase) {
    const result = await firestoreApi.add(name, payload);
    return { id: result.id, ...payload };
  }
  return localStore.create(name, payload);
}

export async function updateItem(name, id, payload) {
  if (useFirebase) {
    await firestoreApi.update(name, id, payload);
    return { id, ...payload };
  }
  return localStore.update(name, id, payload);
}

export async function deleteItem(name, id) {
  if (useFirebase) {
    await firestoreApi.remove(name, id);
    return;
  }
  localStore.remove(name, id);
}

export async function createAttendanceSession({ session, records, actor }) {
  const payload = {
    ...session,
    device: getBrowserMetadata(),
    locked: false,
    submittedAt: new Date().toISOString()
  };
  const logs = [
    {
      type: "attendance_submitted",
      actorId: actor.id,
      actorName: actor.name,
      classId: session.classId,
      subject: session.subject,
      message: `${actor.name} submitted ${session.subject} attendance for ${session.classId}`
    }
  ];

  if (useFirebase) {
    return firestoreApi.batchAttendance({ session: payload, records, logs });
  }

  const created = localStore.create("attendance_sessions", payload);
  records.forEach((record) => localStore.create("attendance_records", { ...record, sessionId: created.id }));
  logs.forEach((log) => localStore.create("reports", { ...log, sessionId: created.id }));
  return created.id;
}

export function hasDuplicateSession(existingSessions, session) {
  const sessionTime = new Date(session.timestamp).getTime();
  return existingSessions.some((item) => {
    const itemTime = new Date(item.timestamp).getTime();
    const withinWindow = Math.abs(sessionTime - itemTime) < 2 * 60 * 60 * 1000;
    return item.classId === session.classId && item.subject === session.subject && item.date === session.date && withinWindow;
  });
}
