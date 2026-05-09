// src/components/RecipeList.jsx
import RecipeCard from "./RecipeCard";

const RecipeList = ({ recipes, nextPage, prevPage, page }) => {
  return (
    <div className="p-4 max-w-6xl mx-auto">
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      <div className="flex justify-center gap-4 mt-8">
        <button
          onClick={prevPage}
          disabled={page === 0}
          className={`px-4 py-2 rounded-full font-medium transition-colors duration-300 ${
            page === 0
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600 text-white"
          }`}
        >
          Prev
        </button>
        <button
          onClick={nextPage}
          className="px-4 py-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 font-medium transition-colors duration-300"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default RecipeList;
