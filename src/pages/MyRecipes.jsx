import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import MyRecipeCard from "../Components/MyRecipeCard";

const MyRecipes = () => {
  const { user } = use(AuthContext);
  const [recipes, setRecipes] = useState([]);
  
  // console.log(recipes);

  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:4000/myRecipes?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => setRecipes(data))
        .catch((err) => console.error(err));
    }
  }, [user?.email]);

  const handleDeleteFromUI = (id) => {
    setRecipes(recipes.filter(item => item._id !== id));
  }

  return (
    <div>
      <div className="max-w-6xl mx-auto my-10">
        <h1 className="text-3xl font-bold text-center mb-6">My Recipes</h1>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {recipes.map((recipe) => (
            <MyRecipeCard key={recipe._id} recipe={recipe} onDelete ={handleDeleteFromUI}></MyRecipeCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyRecipes;
