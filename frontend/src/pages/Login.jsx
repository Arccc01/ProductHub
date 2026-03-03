import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { asyncloginUser } from "../store/actions/userAction";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loginHandler = (user) => {
    dispatch(asyncloginUser(user));
    navigate("/");
  };

  return (
      <div className="w-[90%] sm:w-[70%] md:w-[45%] lg:w-[30%] bg-zinc-800 p-10 ml-[35%] mt-10 rounded-2xl shadow-lg">
        
        <h1 className="text-2xl font-bold text-center text-cyan-400 mb-8">
          Login
        </h1>

        <form
          className="flex flex-col gap-6 text-lg"
          onSubmit={handleSubmit(loginHandler)}
        >
          <input
            {...register("username")}
            className="outline-none border border-zinc-600 bg-zinc-900 rounded-lg p-3 text-white focus:border-cyan-400"
            type="text"
            placeholder="Enter Username"
          />

          <input
            {...register("password")}
            className="outline-none border border-zinc-600 bg-zinc-900 rounded-lg p-3 text-white focus:border-cyan-400"
            type="password"
            placeholder="Enter Password"
          />

          <button className="bg-cyan-500 hover:bg-cyan-600 transition rounded-lg text-lg font-semibold py-2 text-white">
            Login
          </button>

          <p className="text-base text-gray-300 text-center">
            Don't have an account?{" "}
            <Link className="text-cyan-400 font-semibold" to="/register">
              Register
            </Link>
          </p>
        </form>
      </div>
  );
};

export default Login;
