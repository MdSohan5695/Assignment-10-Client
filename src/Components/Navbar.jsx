import React, { use, useState } from "react";
import logo from "../assets/628844_13299918_2507361_c5cb71be_thumbnail.png";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { FaBars, FaTimes } from "react-icons/fa";
import Loading from "./Loading";

const Navbar = () => {
  const { user, singOutUser,loading } = use(AuthContext);
  console.log(user);
  

  const [openMenu, setOpenMenu] = useState(true);
  if(loading){
    return <Loading></Loading>
  }

  const handleSignOut = () => {
    // console.log("handle signout");

    singOutUser()
      .then(() => {
        console.log("sing out successful");
      })
      .catch((error) => {
        console.log(error.message);
      });
  };
  return (
    <div className="container px-2 bg-gray-300 shadow-lg py-2 my-3">
      <div className="flex md:justify-between  items-center gap-6">
        <div className="dropdown md:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h7"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box  mt-3 w-28 p-2 shadow"
          >
            <NavLink to="/">
              <p className=" shadow p-1 my-1">Homepage</p>
            </NavLink>
            <NavLink to="/recipes">
              <p className=" shadow p-1 my-1"> All Recipes</p>
            </NavLink>
            {user && (
              <>
                <NavLink to="/addRecipe">
                  <p className=" shadow p-1 my-1"> Add Recipe</p>
                </NavLink>
                <NavLink to="/myRecipes">
                  <p className=" shadow p-1 my-1"> My Recipes</p>
                </NavLink>
              </>
            )}
          </ul>
        </div>
        <div className="logo navbar-start">
          <img
            className="w-12 h-12 md:w-20 md:h-20 rounded-full"
            src={logo}
            alt=""
          />
        </div>

        <div className="menuItem hidden md:flex items-center justify-between gap-3 lg:gap-5">
          <ul
            tabIndex="-1"
            className=" flex justify-center items-center gap-5  bg-base-100  mt-3 w-full p-2 shadow "
          >
            <NavLink to="/">
              <p className=" shadow p-1 my-1 ">Home</p>
            </NavLink>
            <NavLink to="/recipes">
              <p className=" shadow p-1 my-1">All Recipes</p>
            </NavLink>
            {user && (
              <>
                <div className="flex gap-5">
                  <NavLink to="/addRecipe">
                    <p className=" shadow p-1 my-1"> Add Recipe</p>
                  </NavLink>
                  <NavLink to="/myRecipes">
                    <p className=" shadow p-1 my-1"> My Recipes</p>
                  </NavLink>
                </div>
              </>
            )}
          </ul>
        </div>

        <div className=" checkUser navbar-end">
          {user ? (
            <div className="relative">
              <div
                onClick={() => setOpenMenu(!openMenu)}
                className="cursor-pointer font-bold"
              >
                <div className="avatar ">
                  <div className="w-12 h-12 md:w-20 md:h-20 rounded-full">
                    <img src={user?.photoURL} />
                  </div>
                </div>
              </div>

              {openMenu && (
                <div className="absolute right-0 mt-2 w-20 md:w-40  bg-white shadow-lg rounded-lg p-2 text-[10px] md:text-2xl">
                  <p className="py-1 px-2 hover:bg-gray-100">
                    {user.displayName}
                  </p>

                  <button
                    onClick={handleSignOut}
                    className="btn btn-sm btn-primary w-full mt-2"
                  >
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex gap-2 items-center ">
              <NavLink to="login">
                <button className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl">
                  Login
                </button>
              </NavLink>
              <NavLink to="register">
                <button className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl">
                  Register
                </button>
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
