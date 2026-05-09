// src/components/RecipeCard.jsx
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const RecipeCard = ({ recipe }) => {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFav(favs.some((r) => r.id === recipe.id));
  }, [recipe.id]);

  const toggleFavorite = (e) => {
    e.preventDefault();
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];
    if (isFav) {
      favs = favs.filter((r) => r.id !== recipe.id);
    } else {
      favs.push(recipe);
    }
    localStorage.setItem("favorites", JSON.stringify(favs));
    setIsFav(!isFav);
  };

  return (
    <Link to={`/recipe/${recipe.id}`}>
      <motion.div
        whileHover={{ scale: 1.05, y: -5 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="bg-white border rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 relative"
      >
        <img src={recipe.image} alt={recipe.title} className="w-full h-48 object-cover" />
        <button
          onClick={toggleFavorite}
          className={`absolute top-2 right-2 text-2xl ${
            isFav ? "text-red-500" : "text-gray-400"
          } hover:scale-110 transition-transform`}
        >
          {isFav ? "❤️" : "🤍"}
        </button>
        <div className="p-4">
          <h2 className="text-lg font-bold mb-1">{recipe.title}</h2>
          <p className="text-sm text-gray-600">
            Ready in {recipe.readyInMinutes} min | Servings: {recipe.servings}
          </p>
        </div>
      </motion.div>
    </Link>
  );
};

export default RecipeCard;
