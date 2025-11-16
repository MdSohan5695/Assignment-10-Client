import React from "react";
import { useNavigate } from "react-router";


const RecipeCard = ({ recipe }) => {
  const { _id, image, title, cuisineType, CategoriesType, instructions } =
    recipe;
    const navigate = useNavigate()

    const handleDetails = () => {
     navigate(`/recipes/${_id}`)
    }

  return (
    <div className="max-w-[350px] md:max-w-[300px] space-y-4 rounded-lg bg-white p-6 shadow-lg md:w-[350px] dark:bg-[#18181B]">
      <img
        width={400}
        height={400}
        className="h-[275px] w-[350px] rounded-lg object-cover"
        src={image}
        alt="card navigate ui"
      />
      <div className="grid gap-2">
        <h1 className="text-lg font-semibold">{title}</h1>
        <p className="text-sm text-gray-500 dark:text-white/60">
          {instructions}
        </p>
        <div className="text-lg font-semibold">{cuisineType}</div>
      </div>
      <div className="flex gap-4">
        <button
        onClick={handleDetails}
          type="submit"
          className="rounded-md bg-sky-500 px-4 py-2 text-white transition-colors hover:bg-sky-600 dark:bg-sky-700"
        >
          See Details
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;
