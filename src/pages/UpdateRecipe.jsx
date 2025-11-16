import React, { useState } from "react";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";

const UpdateRecipe = () => {
  const updateRecipe = useLoaderData();
  // console.log(recipe);
  const {
    _id,
    title,
    image,
    cuisineType,
    CategoriesType,
    PreparationTime,
    ingredients,
    instructions,
    like,
  } = updateRecipe;
  // console.log(typeof(like));
  const [likeUpdate, setLikeUpdate] = useState(like);

  const handleUpdateRecipe = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const updateRecipe = Object.fromEntries(formData.entries());
    updateRecipe.like = likeUpdate;
    console.log(updateRecipe);

    // send updated recipe to the db
    fetch(`http://localhost:4000/recipes/${_id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updateRecipe),
    })
      .then((res) => res.json())
      .then((data) => {
        // console.log(data);
        if (data.modifiedCount) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your Recipe has been successful",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  };

  const handleUpdateLike = () => {
    // console.log(" update like function");
    setLikeUpdate(likeUpdate + 1);
  };
  return (
    <div>
      <h1>update Recipe</h1>
      <div className="flex justify-center items-center mx-5 my-10">
        <div className="w-full max-w-full space-y-6 rounded-lg border bg-white p-10 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
          <div className="flex justify-center items-center space-y-1">
            <h3 className="text-3xl font-bold tracking-tight">
              Please Update Recipe
            </h3>
          </div>
          <div>
            <form onSubmit={handleUpdateRecipe} className="space-y-6">
              <div className="space-y-2 text-sm">
                <label className="text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300">
                  Image
                </label>
                <input
                  className="flex h-10 w-full rounded-md border px-3 py-2 focus-visible:outline-none dark:border-zinc-700"
                  id="image"
                  placeholder="Enter your image direct link"
                  name="image"
                  defaultValue={image}
                  type="text"
                />
              </div>
              <div className="space-y-2 text-sm">
                <label className="text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300">
                  Title
                </label>
                <input
                  className="flex h-10 w-full rounded-md border px-3 py-2 focus-visible:outline-none dark:border-zinc-700"
                  id="title"
                  placeholder="Enter your title"
                  name="title"
                  defaultValue={title}
                  type="text"
                />
              </div>
              <div className="space-y-2 text-sm">
                <label className="text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300">
                  Ingredients
                </label>
                <input
                  className="flex h-10 w-full rounded-md border px-3 py-2 focus-visible:outline-none dark:border-zinc-700"
                  id="ingredients"
                  placeholder="Enter your ingredients"
                  name="ingredients"
                  defaultValue={ingredients}
                  type="text"
                />
              </div>
              <div className="space-y-2 text-sm">
                <label className="text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300">
                  Instructions
                </label>

                <textarea
                  className="flex w-full rounded-md border px-3 py-2 focus-visible:outline-none dark:border-zinc-700"
                  id="instructions"
                  placeholder="Enter your instructions"
                  name="instructions"
                  defaultValue={instructions}
                  rows="4"
                ></textarea>
              </div>
              <div className="form-control">
                <label className="text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300">
                  Cuisine Type
                </label>

                <select
                  name="cuisineType"
                  defaultValue={cuisineType}
                  className="flex h-10 w-full rounded-md border px-3 py-2 focus-visible:outline-none dark:border-zinc-700"
                >
                  <option value="" disabled>
                    Select Cuisine Type
                  </option>
                  <option value="Italian">Italian</option>
                  <option value="Mexican">Mexican</option>
                  <option value="Indian">Indian</option>
                  <option value="Chinese">Chinese</option>
                  <option value="Others">Others</option>
                </select>
              </div>

              <div className="space-y-2 text-sm">
                <label className="text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300">
                  Preparation Time
                </label>
                <input
                  className="flex h-10 w-full rounded-md border px-3 py-2 focus-visible:outline-none dark:border-zinc-700"
                  id="PreparationTime"
                  placeholder="Enter your Preparation Time"
                  name="PreparationTime"
                  defaultValue={PreparationTime}
                  type="number"
                />
              </div>
              <div className="form-control">
                <label className="text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300">
                  Categories Type
                </label>

                <select
                  name="CategoriesType"
                  defaultValue={CategoriesType}
                  className="flex h-10 w-full rounded-md border px-3 py-2 focus-visible:outline-none dark:border-zinc-700"
                >
                  <option value="" disabled>
                    Select Categories Type
                  </option>
                  <option value="Breakfast">Breakfast</option>
                  <option value=" Lunch"> Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Dessert">Dessert</option>
                  <option value="Vegan">Vegan</option>
                </select>
              </div>
              <div className="flex justify-between items-center">
                <button
                  type="submit"
                  className="rounded-md bg-sky-500 px-4 py-2 text-white transition-colors hover:bg-sky-600 dark:bg-sky-700"
                >
                  Update Recipe
                </button>

                <div className="flex justify-center items-center">
                  <button
                    type="button"
                    onClick={handleUpdateLike}
                    className="rounded-md bg-sky-500 px-4 py-2 text-white transition-colors hover:bg-sky-600 dark:bg-sky-700"
                  >
                    Like = {likeUpdate}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateRecipe;
