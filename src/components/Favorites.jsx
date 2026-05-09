// src/components/Favorites.jsx
import { useEffect, useState } from "react";
import RecipeCard from "./RecipeCard";
import PageLayout from "./PageLayout";
import Header from "./Header";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(favs);
  }, []);

  return (
    <PageLayout>
      <Header />
      <div className="p-4 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-center">My Favorite Recipes</h1>
        {favorites.length === 0 ? (
          <p className="text-center text-gray-500">No favorites yet. Go save some! 🍽️</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {favorites.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default Favorites;
