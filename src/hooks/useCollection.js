import { useState, useEffect, useCallback } from "react";
import { getCollection, saveCollection } from "../utils/localStorageUtils";

/**
 * Custom hook for managing Pokémon collection state and persistence.
 * Wraps localStorage and provides stateful access to collection data.
 */
export const useCollection = () => {
  const [collection, setCollection] = useState([]);

  // Load collection on mount
  useEffect(() => {
    const storedCollection = getCollection();
    setCollection(storedCollection);
  }, []);

  /**
   * Adds a Pokémon to the collection if it's not already included.
   * Automatically updates local storage.
   */
  const add = useCallback((pokemon) => {
    setCollection((prev) => {
      const exists = prev.some((p) => p.id === pokemon.id);
      if (exists) return prev;

      const updated = [...prev, pokemon];
      saveCollection(updated);
      return updated;
    });
  }, []);

  /**
   * Removes a Pokémon by ID and updates storage.
   */
  // const remove = useCallback((pokemon) => {
  //   setCollection((prev) => {
  //     const updated = prev.filter((p) => p.id !== pokemon.id);
  //     saveCollection(updated);
  //     return updated;
  //   });
  // }, []);
  const remove = useCallback((pokemonToRemove) => {
    setCollection((prev) => {
      const updated = prev.filter((p) => {
        console.log(p.id, pokemonToRemove.id); // DEBUG
        return p.id !== pokemonToRemove.id;
      });
      saveCollection(updated);
      return updated;
    });
  }, []);

  /**
   * Manually override the collection (advanced usage).
   */
  const reset = useCallback((newCollection) => {
    setCollection(newCollection);
    saveCollection(newCollection);
  }, []);

  return {
    collection,
    add,
    remove,
    reset,
  };
};
