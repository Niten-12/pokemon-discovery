import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchPokemons = async ({ pageParam = 0 }) => {
  const res = await axios.get(
    `https://pokeapi.co/api/v2/pokemon?offset=${pageParam}&limit=6`
  );
  const results = await Promise.all(
    res.data.results.map(async (pokemon) => {
      const details = await axios.get(pokemon.url);
      return {
        id: details.data.id,
        name: details.data.name,
        image: details.data.sprites.front_default,
        types: details.data.types.map((t) => t.type.name),
        hp: details.data.stats.find((s) => s.stat.name === "hp").base_stat,
        attack: details.data.stats.find((s) => s.stat.name === "attack")
          .base_stat,
        defense: details.data.stats.find((s) => s.stat.name === "defense")
          .base_stat,
      };
    })
  );
  return results;
};

export const usePokemonQuery = () => {
  return useInfiniteQuery({
    queryKey: ["pokemons"],
    queryFn: fetchPokemons,
    getNextPageParam: (_lastPage, allPages) => allPages.length * 6,
  });
};
