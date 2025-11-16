import React from "react";
import {  useLoaderData } from "react-router";
import RecipeCard from "../Components/RecipeCard";
import Carousel from "../Components/Carousel";
import ChefZoneFAQ from "../Components/ChefZoneFAQ";
import AllRecipesBtn from "../Components/AllRecipesBtn";

const Home = () => {
  // const allRecipes = useLoaderData();
  // console.log(allRecipes);
  // const sortedRecipes = allRecipes.sort((a,b) => b.like - a.like);
  // const top3Recipes = sortedRecipes.slice(0,3);
  // console.log(top3Recipes);

  const topRecipes = useLoaderData();

  return (
    <div>
      <div>
        <h1>This is home</h1>

        <Carousel></Carousel>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
          {/* {top3Recipes.map(recipe => <RecipeCard key={recipe._id} recipe={recipe}></RecipeCard>)} */}

          {topRecipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe}></RecipeCard>
          ))}
        </div>
       <AllRecipesBtn></AllRecipesBtn>
        <ChefZoneFAQ></ChefZoneFAQ>
      </div>
    </div>
  );
};

export default Home;
