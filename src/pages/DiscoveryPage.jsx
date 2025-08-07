import { useEffect, useRef } from "react";
import { usePokemonQuery } from "../hooks/usePokemonQuery";
import { useIntersection } from "../hooks/useIntersection";
import PokemonCard from "../components/PokemonCard";
import { useCollection } from "../hooks/useCollection";

const DiscoveryPage = () => {
  const { data, fetchNextPage, hasNextPage, isFetching } = usePokemonQuery();
  const loaderRef = useRef();
  const isVisible = useIntersection(loaderRef);

  const { collection, add, remove } = useCollection();

  useEffect(() => {
    if (isVisible && hasNextPage && !isFetching) {
      fetchNextPage();
    }
  }, [isVisible, hasNextPage, isFetching, fetchNextPage]);

  return (
    <div
      className="discovery-container"
      style={{
        minHeight: "100vh",
        padding: "40px 16px",
        background:
          "linear-gradient(135deg, #1e3c72, #2a5298, #ffffff, #87cefa)",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <div
        className="card-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "24px",
          maxWidth: "1500px",
          width: "60%",
        }}
      >
        {data?.pages.flat().map((pokemon) => {
          const isInCollection = collection.some((p) => p.id === pokemon.id);
          return (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              onAdd={add}
              onRemove={remove}
              isInCollection={isInCollection}
            />
          );
        })}

        <div
          ref={loaderRef}
          className="loader"
          style={{
            gridColumn: "1 / -1",
            textAlign: "center",
            fontSize: "16px",
            fontWeight: "bold",
            color: "#888",
            paddingTop: "20px",
          }}
        >
          {isFetching ? "Loading more Pokémon…" : ""}
        </div>
      </div>
    </div>
  );
};

export default DiscoveryPage;

// import { useEffect, useRef } from "react";
// import { usePokemonQuery } from "../hooks/usePokemonQuery";
// import { useIntersection } from "../hooks/useIntersection";
// import PokemonCard from "../components/PokemonCard";
// import { useCollection } from "../hooks/useCollection";

// const DiscoveryPage = () => {
//   const { data, fetchNextPage, hasNextPage, isFetching } = usePokemonQuery();
//   const loaderRef = useRef();
//   const isVisible = useIntersection(loaderRef);

//   useEffect(() => {
//     if (isVisible && hasNextPage && !isFetching) {
//       fetchNextPage();
//     }
//   }, [isVisible, hasNextPage, isFetching, fetchNextPage]);

//   // const addToCollection = (pokemon) => {
//   //   const collection = getCollection();
//   //   const exists = collection.some((p) => p.id === pokemon.id);
//   //   if (!exists) {
//   //     saveCollection([...collection, pokemon]);
//   //   }
//   // };
//   const { add } = useCollection();

//   return (
//     <div
//       className="discovery-container"
//       style={{
//         minHeight: "100vh",
//         padding: "40px 16px",
//         background:
//           "linear-gradient(135deg, #1e3c72, #2a5298, #ffffff, #87cefa)",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "flex-start",
//       }}
//     >
//       <div
//         className="card-grid"
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(3, 1fr)",
//           gap: "24px",
//           maxWidth: "1500px",
//           width: "60%",
//         }}
//       >
//         {data?.pages.flat().map((pokemon) => (
//           <PokemonCard
//             key={pokemon.id}
//             pokemon={pokemon}
//             onAdd={add}
//             isInCollection={false}
//           />
//         ))}

//         <div
//           ref={loaderRef}
//           className="loader"
//           style={{
//             gridColumn: "1 / -1",
//             textAlign: "center",
//             fontSize: "16px",
//             fontWeight: "bold",
//             color: "#888",
//             paddingTop: "20px",
//           }}
//         >
//           {isFetching ? "Loading more Pokémon…" : ""}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DiscoveryPage;
