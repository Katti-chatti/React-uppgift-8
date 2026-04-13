import { useState } from "react";
import type { Recipe } from "../types/recipes.types";

type RecipeFormProps = {
    onAddRecipe: (recipe: Recipe) => void
}

function RecipeForm({ onAddRecipe }: RecipeFormProps) {
    const [name, setName] = useState("")
    const [ingredients, setIngredients] = useState("")
    const [time, setTime] = useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

    const newRecipe: Recipe = {
        id: Date.now(),
        name,
        ingredients,
        time
    }
   
    onAddRecipe(newRecipe);
    setName("")
    setIngredients("")
    setTime("")
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text"
                placeholder="Recipe Name"
                value={name}
                onChange={(e) => setName(e.target.value)} />

                <input type="text"
                placeholder="Ingredients"
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)} />

                <input type="text"
                placeholder="Time"
                value={time}
                onChange={(e) => setTime(e.target.value)} />

                <button type="submit">Add recipe</button>
            </form>
        </div>
    )
}

export default RecipeForm;