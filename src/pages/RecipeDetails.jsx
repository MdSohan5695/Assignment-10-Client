import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const RecipeDetails = () => {
    const {id} = useParams();
    // console.log(typeof(id));
    const data = useLoaderData();
    const recipe = data.find(item => item._id == id);
    const { title, image, cuisineType, CategoriesType, PreparationTime, ingredients, instructions, like} = recipe;
   

   
    return (
        <div>
     <div className="flex justify-center my-10 px-4">
      <div className="w-full max-w-5xl bg-white dark:bg-[#18181B] rounded-xl shadow-2xl p-6 md:p-10 space-y-6 transition-transform transform hover:scale-105">
        <h1 className="text-3xl font-bold text-center">{title}</h1>
        <img
          src={image}
          alt={title}
          className="w-full h-[400px] md:h-[500px] object-cover rounded-xl shadow-lg"
        />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <p className="text-lg"><strong>Cuisine:</strong> {cuisineType}</p>
            <p className="text-lg"><strong>Category:</strong> {CategoriesType}</p>
            <p className="text-lg"><strong>Preparation Time:</strong> {PreparationTime} min</p>
            
          </div>
          <div className="space-y-2">
            <p className="text-lg"><strong>Ingredients:</strong></p>
            <ul className="list-disc list-inside">
              {ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-2">Instructions:</h2>
          <p className="text-gray-700 dark:text-gray-300">{instructions}</p>
        </div>
        <button
                  type="button"
                 
                  className="rounded-md bg-sky-500 px-4 py-2 text-white transition-colors hover:bg-sky-600 dark:bg-sky-700"
                >
                  Like = {like}
                </button>
      </div>
      
    </div>
        </div>
    );
};

export default RecipeDetails;