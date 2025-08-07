import React from "react";
import "./styles.css"; // Custom CSS styles

// 🎨 Type-to-color mapping for background styling
const getTypeColor = (type) => {
  const colors = {
    fire: "#fddfdf",
    water: "#def3fd",
    grass: "#defde0",
    electric: "#fcf7de",
    ice: "#e0f5ff",
    fighting: "#e6e0d4",
    poison: "#f0d4f0",
    ground: "#f4e7da",
    flying: "#f5f5f5",
    psychic: "#eaeda1",
    bug: "#f8d5a3",
    rock: "#d5d5d4",
    ghost: "#ebebeb",
    dragon: "#97b3e6",
    dark: "#a9a9a9",
    steel: "#dcdcdc",
    fairy: "#fceaff",
    normal: "#f5f5f5",
  };
  return colors[type?.toLowerCase()] || "#eee"; // Fallback for unknown types
};

// 🧩 Main Component
const PokemonCard = ({ pokemon, onAdd, onRemove, isInCollection }) => {
  const primaryType = pokemon?.types?.[0] || "normal";
  const backgroundColor = getTypeColor(primaryType);

  return (
    <div className="pokemon-card">
      {/* 🚀 Add or Remove Button */}
      <div className="add-remove-button">
        {isInCollection ? (
          <button
            className="remove-button"
            onClick={() => onRemove && onRemove(pokemon)}
            title="Remove from Collection"
          >
            ❌
          </button>
        ) : (
          <button
            className="add-button"
            onClick={() => onAdd && onAdd(pokemon)}
            title="Add to Collection"
          >
            ➕
          </button>
        )}
      </div>

      {/* 🖼️ Image Section */}
      <div className="image-container">
        <div
          className="pokemon-image-wrapper"
          style={{
            backgroundColor: backgroundColor,
          }}
        >
          <img
            src={pokemon.image}
            alt={pokemon.name}
            className="pokemon-image"
          />
        </div>
      </div>

      {/* 🏷️ Name */}
      <h2 className="pokemon-name">{pokemon.name}</h2>

      {/* 🧬 Types */}
      <div className="types-container">
        {pokemon.types?.map((type) => (
          <span key={type} className={`type-badge ${type.toLowerCase()}`}>
            {type}
          </span>
        ))}
      </div>

      {/* 📊 Stats */}
      <div className="stats-container">
        <div className="stat">
          HP <strong>{pokemon.hp}</strong>
        </div>
        <div className="stat">
          Attack <strong>{pokemon.attack}</strong>
        </div>
        <div className="stat">
          Defense <strong>{pokemon.defense}</strong>
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
