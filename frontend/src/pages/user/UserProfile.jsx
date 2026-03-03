import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { asynclogoutUser, asyncUpdateUser } from "../../store/actions/userAction";

const UserProfile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch()

  const {
    userReducer: { user },
  } = useSelector((state) => state);

  const { register, reset, handleSubmit } = useForm({
    defaultValues: {
      username: "",
      name: "",
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        username: user.username,
        name: user.name,
        email: user.email,
        password: user.password,
      });
    }
  }, [user, reset]);

  const updateUserHandler = (data) => {
    dispatch(asyncUpdateUser(user.id,data))
  };

  const logOutHandler = () => {
     dispatch(asynclogoutUser(user))
     navigate('/login')
  };

  if (!user) {
    return <h1 className="text-center mt-10 text-xl font-semibold">Loading...</h1>;
  }

  return (
      <>
      {/* Transparent Card */}
      <div className=" mx-55 mt-6 w-full max-w-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-2xl p-8 text-white">
        
        {/* Profile Header */}
        <div className="flex items-center gap-5 border-b border-white/20 pb-6 mb-6">
          <div className="w-20 h-20 rounded-full bg-blue-600 flex justify-center items-center text-white text-3xl font-bold shadow-lg">
            {user.name[0].toUpperCase()}
          </div>

          <div>
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <p className="text-gray-300">{user.email}</p>
            <p className="text-sm text-cyan-400 font-semibold">
              {user.isAdmin ? "Admin User" : "Normal User"}
            </p>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(updateUserHandler)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Username */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-200 font-semibold">Username</label>
            <input
              {...register("username")}
              className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 outline-none text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400"
              type="text"
              placeholder="Username"
            />
          </div>

          {/* Name */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-200 font-semibold">Name</label>
            <input
              {...register("name")}
              className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 outline-none text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400"
              type="text"
              placeholder="Name"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-200 font-semibold">Email</label>
            <input
              {...register("email")}
              className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 outline-none text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400"
              type="email"
              placeholder="Email"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-200 font-semibold">Password</label>
            <input
              {...register("password")}
              className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 outline-none text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400"
              type="password"
              placeholder="Password"
            />
          </div>

          {/* Buttons */}
          <div className="md:col-span-2 flex justify-between mt-6 gap-4">
            <button
              type="submit"
              className="w-full md:w-[45%] bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition"
            >
              Update Profile
            </button>

            <button
              type="button"
              onClick={logOutHandler}
              className="w-full md:w-[45%] bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        </form>
      </div>
      </>
  );
};

export default UserProfile;
