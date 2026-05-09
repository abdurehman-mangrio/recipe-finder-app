// src/App.jsx
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import RecipeList from "./components/RecipeList";
import SkeletonLoader from "./components/RecipeSkeleton";
import PageLayout from "./components/PageLayout";
import Header from "./components/Header";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";

const API_KEY = "69342369bd2d4ac78072eddc7f902dc7";

const App = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("pasta");
  const [diet, setDiet] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [page, setPage] = useState(0);

  const resultsRef = useRef(null);

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const offset = page * 12;
      const response = await axios.get(
        `https://api.spoonacular.com/recipes/complexSearch`,
        {
          params: {
            apiKey: API_KEY,
            query,
            number: 12,
            offset,
            diet,
            cuisine,
            addRecipeInformation: true,
          },
        }
      );
      setRecipes(response.data.results);
      if (resultsRef.current) {
        resultsRef.current.scrollIntoView({ behavior: "smooth" });
      }
    } catch (err) {
      console.error("Error fetching recipes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, [query, diet, cuisine, page]);

  const popularTags = ["Quick", "Vegan", "Biryani", "Healthy", "Low-Carb"];

  return (
    <PageLayout>
      <Header />

      <motion.section
        className="text-center py-16 px-4 bg-gradient-to-br from-green-50 via-emerald-100 to-white"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-600 tracking-tight mb-4 flex justify-center items-center gap-2">
          Discover
          <TypeAnimation
            sequence={[
              " Authentic Pakistani Dishes", 2500,
              " Spicy Biryani Recipes", 2500,
              " Easy Desi Meals", 2500,
              " Vegetarian Pakistani Foods", 2500,
              "", 1000,
            ]}
            wrapper="span"
            speed={40}
            repeat={Infinity}
            className="text-blue-600 font-extrabold italic"
          />
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
          Search meals from around the world and get inspired by flavorful ideas tailored to your taste.
        </p>
        <div className="max-w-3xl mx-auto">
          <SearchBar
            onSearch={(q, d, c) => {
              setQuery(q);
              setDiet(d);
              setCuisine(c);
              setPage(0);
            }}
          />

          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {popularTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setQuery(tag);
                  setPage(0);
                }}
                className="px-4 py-1 text-sm bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition"
              >
                {tag}
              </button>
            ))}
          </div>

          <Link
            to="/pakistani-recipes"
            className="inline-block mt-6 px-6 py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-orange-600 transition"
          >
            Try Pakistani Recipes
          </Link>
        </div>
      </motion.section>

      <div ref={resultsRef} />

      {loading ? (
        <SkeletonLoader />
      ) : (
        <motion.div
          key={`${query}-${diet}-${cuisine}-${page}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          layout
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

export default App;
