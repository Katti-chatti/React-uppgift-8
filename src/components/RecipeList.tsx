import type { Recipe } from "../types/recipes.types";
import RecipeCard from "./RecipeCard";

type RecipeListProps = {
  recipes: Recipe[];
  onDelete: (id: number) => void
};

function RecipeList({ recipes, onDelete }: RecipeListProps) {
    return (
        <div>
            <h2>Recipes</h2>

            {recipes.map((recipe) => (
                <RecipeCard 
                key={recipe.id} 
                recipe={recipe}
                onDelete={onDelete}
                />
            ))}
        </div>
    )
}

export default RecipeList;