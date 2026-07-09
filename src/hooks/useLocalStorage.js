import { useState, useEffect } from "react";

/**
 * Hook que sincroniza un estado de React con LocalStorage.
 * Recupera automáticamente la información almacenada al cargar la app
 * y guarda cualquier cambio posterior.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch (error) {
      console.error("Error al leer LocalStorage:", error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error al escribir en LocalStorage:", error);
    }
  }, [key, value]);

  return [value, setValue];
}
