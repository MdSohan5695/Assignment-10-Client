import React, { use } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { signInUser, googleSignInUser } = use(AuthContext);
  
  const GoogleSingIn = () => {
    console.log("Google SignIn");
    googleSignInUser()
    .then((result) => {
      console.log(result.user);
      navigate("/")
    })
    .catch((error) => {
      console.log(error.message);
    })
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    // console.log(email, password);

    signInUser(email, password)
      .then((result) => {
        console.log(result.user);
        navigate("/");
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  return (
    <div>
      <h1>Login</h1>
      <div className="py-10 px-4 ">
        <div className="hero bg-gray-300 py-10 ">
          <div className="card bg-base-100 w-full max-w-sm md:max-w-md lg:max-w-lg shadow-2xl mx-auto">
            <div className="card-body">
              <h1 className="text-2xl md:text-4xl font-extrabold text-center py-4">
                Please login
              </h1>

              <form onSubmit={handleLogin} className="fieldset space-y-3">
                <label className="label font-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  // ref={emailRef}
                  className="input input-bordered w-full"
                  placeholder="Email"
                />

                <label className="input w-full">
                  <svg
                    className="h-[1em] opacity-50"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <g
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2.5"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                      <circle
                        cx="16.5"
                        cy="7.5"
                        r=".5"
                        fill="currentColor"
                      ></circle>
                    </g>
                  </svg>
                  <input
                    name="password"
                    type="password"
                    required
                    placeholder="Password"
                    minLength="6"
                    pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}"
                    title="Must be more than 6 characters, including number, lowercase letter, uppercase letter"
                  />
                </label>
                <p className="validator-hint hidden">
                  Must be more than 6 characters, including
                  <br />
                  At least one number <br />
                  At least one lowercase letter <br />
                  At least one uppercase letter
                </p>

                <div className="text-sm">
                  <a className="link link-hover text-blue-600">
                    Forgot password?
                  </a>
                </div>

                <button type="submit" className="btn btn-neutral w-full mt-4">
                  Login
                </button>
              </form>
              <p className="font-semibold text-center">OR</p>
              {/* Google */}
              <button
                onClick={GoogleSingIn}
                className="btn bg-white text-black border-[#e5e5e5]"
              >
                <svg
                  aria-label="Google logo"
                  width="16"
                  height="16"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <g>
                    <path d="m0 0H512V512H0" fill="#fff"></path>
                    <path
                      fill="#34a853"
                      d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                    ></path>
                    <path
                      fill="#4285f4"
                      d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                    ></path>
                    <path
                      fill="#fbbc02"
                      d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                    ></path>
                    <path
                      fill="#ea4335"
                      d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                    ></path>
                  </g>
                </svg>
                Login with Google
              </button>
              <p className="text-center ">
                you new this website ?{" "}
                <NavLink to="/register">
                  <span className="font-semibold"> please Register</span>
                </NavLink>{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
