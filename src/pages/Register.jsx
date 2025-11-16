import React, { use } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { updateProfile } from "firebase/auth";
import { auth } from "../firebase/firebase.init";

const Register = () => {
  const navigate = useNavigate();
  const {createUser} = use(AuthContext);

  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const photo = e.target.photo.value;
    const password = e.target.password.value;
    console.log(name, email, photo, password);

    createUser(email,password)
    .then((result) => {
      console.log(result.user);
      navigate("/")

      // user update

// updateProfile(auth.currentUser, {
//   displayName: "Jane Q. User", photoURL: "https://example.com/jane-q-user/profile.jpg"
// }).then(() => {
//   // Profile updated!
//   // ...
// }).catch((error) => {
//   // An error occurred
//   // ...
// });

const profile = {
  displayName: name,
  photoURL: photo,
  
 

}

updateProfile(auth.currentUser,profile)
.then(() => {
  console.log("user profile update done");
})
.catch((error) => {
  console.log(error.message);
})
      



    })
    .catch((error) => {
      console.log(error.message);
    })
  };
  return (
    <div>
      <h1>Register</h1>
      <div className="py-10 px-4 ">
        <div className="hero bg-gray-300 py-10 ">
          <div className="card bg-base-100 w-full max-w-sm md:max-w-md lg:max-w-lg shadow-2xl mx-auto">
            <div className="card-body">
              <h1 className="text-2xl md:text-4xl font-extrabold text-center py-4">
                Please Register
              </h1>
              <form onSubmit={handleRegister} className="fieldset space-y-3">
                <label className="label font-semibold">Name</label>
                <input
                  type="text"
                  name="name"
                  className="input input-bordered w-full"
                  placeholder="Name"
                />

                <label className="label font-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input input-bordered w-full"
                  placeholder="Email"
                />

                <label className="label font-semibold">Photo</label>
                <input
                  type="url"
                  name="photo"
                  className="input input-bordered w-full"
                  placeholder="Photo Ulr"
                />

                <label className="input validator w-full">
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

                <button className="btn btn-neutral w-full mt-4">
                  Register
                </button>

            
              </form>
              <p className="font-semibold text-center">OR</p>

              <p className="text-center ">
                Have you account previous ?{" "}
                <NavLink to="/login">
                  <span className="font-semibold"> please Login</span>
                </NavLink>{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
