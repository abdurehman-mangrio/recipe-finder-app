// src/components/RecipeDetail.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import PageLayout from "./PageLayout";
import Header from "./Header";

const API_KEY = "69342369bd2d4ac78072eddc7f902dc7";

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await axios.get(`https://api.spoonacular.com/recipes/${id}/information`, {
          params: {
            apiKey: API_KEY,
          },
        });
        setRecipe(res.data);
      } catch (error) {
        console.error("Failed to load recipe", error);
      }
    };
    fetchDetail();
  }, [id]);

  if (!recipe) return <p className="text-center">Loading...</p>;

  return (
    <PageLayout>
      <Header />
      <div className="max-w-4xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-4 text-center">{recipe.title}</h1>
        <img src={recipe.image} alt={recipe.title} className="w-full rounded-lg mb-4" />
        <p className="text-gray-600 mb-2">⏱ Ready in {recipe.readyInMinutes} minutes</p>
        <p className="text-gray-600 mb-4">🍽 Servings: {recipe.servings}</p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Ingredients:</h2>
        <ul className="list-disc list-inside mb-4">
          {recipe.extendedIngredients?.map((item) => (
            <li key={item.id}>{item.original}</li>
          ))}
        </ul>

        <h2 className="text-xl font-semibold mt-6 mb-2">Instructions:</h2>
        <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: recipe.instructions || "No instructions provided." }} />
      </div>
    </PageLayout>
  );
};

export default RecipeDetail;
