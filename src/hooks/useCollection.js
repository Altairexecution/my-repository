import { useCallback, useEffect, useState } from "react";
import { createItem, deleteItem, listCollection, updateItem } from "@/services/dataService";

export function useCollection(name) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setRows(await listCollection(name));
    } finally {
      setLoading(false);
    }
  }, [name]);

  useEffect(() => {
    refresh();
    const handler = (event) => {
      if (!event.detail || event.detail.collection === name) refresh();
    };
    window.addEventListener("smartattend:data", handler);
    return () => window.removeEventListener("smartattend:data", handler);
  }, [name, refresh]);

  return {
    rows,
    loading,
    refresh,
    create: async (payload) => {
      const result = await createItem(name, payload);
      await refresh();
      return result;
    },
    update: async (id, payload) => {
      const result = await updateItem(name, id, payload);
      await refresh();
      return result;
    },
    remove: async (id) => {
      await deleteItem(name, id);
      await refresh();
    }
  };
}
