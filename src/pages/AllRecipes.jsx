import React from 'react';
import { useLoaderData } from 'react-router';
import RecipeCard from '../Components/RecipeCard';

const AllRecipes = () => {
    const recipes = useLoaderData();
    console.log(recipes);
    return (
        <div>
            <h1>All Recipes page</h1>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center' >
                {
                    recipes.map(recipe => <RecipeCard key={recipe._id} recipe={recipe}></RecipeCard>)
                }
            </div>
        </div>
    );
};

export default AllRecipes;