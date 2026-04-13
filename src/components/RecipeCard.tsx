import type { Recipe } from "../types/recipes.types";

type RecipeCardProps = {
  recipe: Recipe;
  onDelete: (id: number) => void
};

function RecipeCard({ recipe, onDelete }: RecipeCardProps) {
  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <h3>{recipe.name}</h3>
      <p>Ingredients: {recipe.ingredients}</p>
      <p>Time: {recipe.time}</p>
      <button onClick={() => onDelete(recipe.id)}>
        Delete
        </button>
    </div>
  );
}

export default RecipeCard;