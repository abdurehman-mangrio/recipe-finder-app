// src/pages/PakistaniRecipes.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import RecipeList from "../components/RecipeList";
import SkeletonLoader from "../components/RecipeSkeleton";
import PageLayout from "../components/PageLayout";
import Header from "../components/Header";
import { motion } from "framer-motion";

const API_KEY = "69342369bd2d4ac78072eddc7f902dc7";

const PakistaniRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);

  const fetchPakistaniRecipes = async () => {
    setLoading(true);
    try {
      const offset = page * 12;
      const res = await axios.get("https://api.spoonacular.com/recipes/complexSearch", {
        params: {
          apiKey: API_KEY,
          query: "Pakistani",
          number: 12,
          offset,
          addRecipeInformation: true,
        },
      });
      setRecipes(res.data.results);
    } catch (error) {
      console.error("Failed to fetch Pakistani recipes", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPakistaniRecipes();
  }, [page]);

  return (
    <PageLayout>
      <Header />
      <motion.section
        className="text-center py-16 px-4 bg-gradient-to-br from-orange-50 via-yellow-100 to-white"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-extrabold text-blue-600 mb-4 drop-shadow-sm">
          Pakistani Recipes
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Explore rich and flavorful Pakistani dishes including Biryani, Nihari, Haleem, and more.
        </p>
      </motion.section>

      {loading ? (
        <SkeletonLoader />
      ) : (
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <RecipeList
            recipes={recipes}
            nextPage={() => setPage((p) => p + 1)}
            prevPage={() => setPage((p) => Math.max(0, p - 1))}
            page={page}
          />
        </motion.div>
      )}
    </PageLayout>
  );
};

export default PakistaniRecipes;
