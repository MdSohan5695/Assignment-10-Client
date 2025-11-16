import React, { use, useState } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../context/AuthContext";

const AddRecipe = () => {
  const [like, setLike] = useState(0);
  const {user} =use(AuthContext);
  // console.log(user.email);
  const handleAddRecipe = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const newRecipeData = Object.fromEntries(formData.entries());
    // console.log(newRecipeData);

    newRecipeData.ingredients = newRecipeData.ingredients
      .split(",")
      .map((item) => item.trim());
    newRecipeData.like = like;
    newRecipeData.userEmail = user?.email;
    // console.log(newRecipeData.ingredients);
    // console.log(typeof(newRecipeData.instructions));
    console.log(newRecipeData);

    // send Recipe data to the db
    fetch("http://localhost:4000/recipes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newRecipeData),
    })
      .then((res) => res.json())
      .then((data) => {
        // console.log("after adding recipe to db ",data);
        if (data.insertedId) {
          // console.log("Insert recipe successful.");
          Swal.fire({
            title: "Add recipe successful",
            icon: "success",
            draggable: true,
          });
        }
      });
  };

  const handleLike = () => {
    setLike(like + 1);
    console.log(like);
  };
  return (
    <div className="flex justify-center items-center mx-5 my-10">
      <div className="w-full max-w-full space-y-6 rounded-lg border bg-white p-10 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
        <div className="flex justify-center items-center space-y-1">
          <h3 className="text-3xl font-bold tracking-tight">
            Please Add Recipe
          </h3>
        </div>
        <div>
          <form onSubmit={handleAddRecipe} className="space-y-6">
            <div className="space-y-2 text-sm">
              <label className="text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300">
                Image
              </label>
              <input
                className="flex h-10 w-full rounded-md border px-3 py-2 focus-visible:outline-none dark:border-zinc-700"
                id="image"
                placeholder="Enter your image direct link"
                name="image"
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
                rows="4"
              ></textarea>
            </div>
            <div className="form-control">
              <label className="text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300">
                Cuisine Type
              </label>

              <select
                name="cuisineType"
                className="flex h-10 w-full rounded-md border px-3 py-2 focus-visible:outline-none dark:border-zinc-700"
                defaultValue=""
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
                type="number"
              />
            </div>
            <div className="form-control">
              <label className="text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300">
                Categories Type
              </label>

              <select
                name="CategoriesType"
                className="flex h-10 w-full rounded-md border px-3 py-2 focus-visible:outline-none dark:border-zinc-700"
                defaultValue=""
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
                Add Recipe
              </button>

              <div className="flex justify-center items-center">
                <button
                  type="button"
                  onClick={handleLike}
                  className="rounded-md bg-sky-500 px-4 py-2 text-white transition-colors hover:bg-sky-600 dark:bg-sky-700"
                >
                  Like = {like}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddRecipe;
