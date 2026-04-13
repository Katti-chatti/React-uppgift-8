import { useState } from "react";
import RecipeForm from "./components/RecipeForm";
import RecipeList from "./components/RecipeList";
import type { Recipe } from "./types/recipes.types";

function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([])

  const addRecipe = (newRecipe: Recipe) => {
  setRecipes((prev) => [...prev, newRecipe]);
};
//La till en delete knapp - filter behåller alla recipes förutom den med matchande ID
const deleteRecipe = (id: number) => {
  setRecipes((prev) => prev.filter((recipe) => recipe.id !== id));
};

  return (
   <div>
    <h1>Add your recipe</h1>

    <RecipeForm onAddRecipe={addRecipe} />
    <RecipeList recipes={recipes} onDelete={deleteRecipe} />

   </div>
  )
}

export default App;
