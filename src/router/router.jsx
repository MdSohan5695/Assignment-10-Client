import React from "react";
import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import MainLayout from "../Layout/MainLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PrivateRouter from "./PrivateRouter";
import AddRecipe from "../pages/AddRecipe";
import AllRecipes from "../pages/AllRecipes";
import RecipeDetails from "../pages/RecipeDetails";
import MyRecipes from "../pages/MyRecipes";
import UpdateRecipe from "../pages/UpdateRecipe";
import ErrorPage from "../Components/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        // loader: () => fetch(`http://localhost:4000/recipes`),
        loader: () => fetch("http://localhost:4000/topRecipes"),
        element: <Home></Home>,
        
      },
      {
        path: "login",
        element: <Login></Login>,
      },

      {
        path: "register",
        element: <Register></Register>,
      },
      {
        path: "recipes",
        loader: () => fetch("http://localhost:4000/recipes"),
        element: <AllRecipes></AllRecipes>,
      },
      {
        path: "recipes/:id",
        loader: () => fetch("http://localhost:4000/recipes"),
        element: (
          <PrivateRouter>
            <RecipeDetails></RecipeDetails>
          </PrivateRouter>
        ),
      },
      {
        path: "updateRecipe/:id",
        loader:({params}) => fetch(`http://localhost:4000/recipes/${params.id}`),
        element: (
          <PrivateRouter>
            <UpdateRecipe></UpdateRecipe>
          </PrivateRouter>
        )
      },
      {
        path: "addRecipe",
        element: (
          <PrivateRouter>
            <AddRecipe></AddRecipe>
          </PrivateRouter>
        ),
      },
      {
        path: "myRecipes",
        element: (
          <PrivateRouter>
            <MyRecipes></MyRecipes>
          </PrivateRouter>
        ),
      },
    ],
  },
]);
