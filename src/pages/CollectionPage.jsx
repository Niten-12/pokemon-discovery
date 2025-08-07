// Collection Page
// import { useState, useEffect } from "react";
import PokemonCard from "../components/PokemonCard";
import { useCollection } from "../hooks/useCollection";

import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const SortableItem = ({ pokemon, onRemove }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: pokemon.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <PokemonCard pokemon={pokemon} onRemove={onRemove} isInCollection />
    </div>
  );
};

const CollectionPage = () => {
  const { collection, remove, reset } = useCollection();

  const handleRemove = (pokemon) => {
    remove(pokemon);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = collection.findIndex((p) => p.id === active.id);
      const newIndex = collection.findIndex((p) => p.id === over.id);
      const reordered = arrayMove(collection, oldIndex, newIndex);
      reset(reordered);
    }
  };

  return (
    <div
      className="collection-container"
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
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={collection.map((p) => p.id)}
          strategy={verticalListSortingStrategy}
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
            {collection.map((pokemon) => (
              <SortableItem
                key={pokemon.id}
                pokemon={pokemon}
                onRemove={handleRemove}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default CollectionPage;

// import { useState, useEffect } from "react";
// import PokemonCard from "../components/PokemonCard";
// import { getCollection, saveCollection } from "../utils/localStorageUtils";
// import { DndContext, closestCenter } from "@dnd-kit/core";
// import {
//   arrayMove,
//   SortableContext,
//   verticalListSortingStrategy,
// } from "@dnd-kit/sortable";
// import { useSortable } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";

// const SortableItem = ({ pokemon, onRemove }) => {
//   const { attributes, listeners, setNodeRef, transform, transition } =
//     useSortable({ id: pokemon.id });
//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//   };

//   return (
//     <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
//       <PokemonCard pokemon={pokemon} onRemove={onRemove} isInCollection />
//     </div>
//   );
// };

// const CollectionPage = () => {
//   const [collection, setCollection] = useState([]);

//   useEffect(() => {
//     setCollection(getCollection());
//   }, []);

//   const handleRemove = (pokemon) => {
//     const updated = collection.filter((p) => p.id !== pokemon.id);
//     setCollection(updated);
//     saveCollection(updated);
//   };

//   const handleDragEnd = (event) => {
//     const { active, over } = event;
//     if (active.id !== over.id) {
//       const oldIndex = collection.findIndex((p) => p.id === active.id);
//       const newIndex = collection.findIndex((p) => p.id === over.id);
//       const reordered = arrayMove(collection, oldIndex, newIndex);
//       setCollection(reordered);
//       saveCollection(reordered);
//     }
//   };

//   return (
//     <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
//       <SortableContext
//         items={collection.map((p) => p.id)}
//         strategy={verticalListSortingStrategy}
//       >
//         <div className="grid">
//           {collection.map((pokemon) => (
//             <SortableItem
//               key={pokemon.id}
//               pokemon={pokemon}
//               onRemove={handleRemove}
//             />
//           ))}
//         </div>
//       </SortableContext>
//     </DndContext>
//   );
// };

// export default CollectionPage;
