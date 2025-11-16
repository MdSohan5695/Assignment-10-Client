import React from "react";
import { Link } from "react-router";
import Swal from "sweetalert2";

const MyRecipeCard = ({ recipe,onDelete }) => {
  const {
    _id,
    title,
    image,
    cuisineType,
    CategoriesType,
    PreparationTime,
    ingredients,
    instructions,
  } = recipe;
  // console.log(ingredients);
  const ingredientsArray =
    typeof ingredients === "string" ? ingredients.split(",") : ingredients;

  const handleDelete = (_id) => {
    console.log("delete ", _id);

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      //   console.log(result.isConfirmed);
      if (result.isConfirmed) {
        // start deleting the recipe

        fetch(`http://localhost:4000/recipes/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            // console.log("after delete ", data);
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your recipe has been deleted.",
                icon: "success",
              });

              onDelete(_id)
            }
          });
      }
    });
  };

  return (
    <div>
      <div className="shadow-lg rounded-xl border p-4 bg-white">
        <img
          src={image}
          alt={title}
          className="rounded-lg h-48 w-full object-cover"
        />
        <h2 className="text-xl font-semibold mt-2">{title}</h2>
        <p className="text-sm text-gray-500">
          <strong>Cuisine:</strong> {cuisineType}
        </p>
        <p className="text-sm text-gray-500">
          <strong>Category:</strong> {CategoriesType}
        </p>

        <div className="space-y-2">
          <p className="text-lg">
            <strong>Ingredients:</strong>
          </p>
          <ul className="list-disc list-inside">
            {ingredientsArray.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-gray-500">
          <strong>Instructions:</strong> {instructions}
        </p>
        <p className="text-sm text-gray-500">
          <strong>Prep Time:</strong> {PreparationTime} min
        </p>

        <div className="flex justify-between items-center my-5">
          <div>
            <Link to={`/updateRecipe/${_id}`}>
              <button
                type="button"
                className="rounded-md bg-sky-500 px-4 py-2 text-white transition-colors hover:bg-sky-600 dark:bg-sky-700"
              >
                Update
              </button>
            </Link>
          </div>
          <div>
            <button
              onClick={() => handleDelete(_id)}
              type="button"
              className="rounded-md bg-sky-500 px-4 py-2 text-white transition-colors hover:bg-sky-600 dark:bg-sky-700"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyRecipeCard;
