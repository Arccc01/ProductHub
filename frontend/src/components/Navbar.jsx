import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { asynclogoutUser } from "../store/actions/userAction";

const Navbar = () => {
  const user = useSelector((state) => state.userReducer.user);
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const logoutHandler = () =>{
    dispatch(asynclogoutUser())
    navigate('/')
  }

  return (
    <div className="flex justify-center  items-center gap-10 pt-10 text-xl mb-5">
      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "text-cyan-400" : "")}
      >
        Home
      </NavLink>
      {user ? (
        <>
        {user?.isAdmin ?(<NavLink end
          to="/admin/create-product"
          className={({ isActive }) => (isActive ? "text-cyan-400" : "")}
        >
          Create Product
        </NavLink>) : null}
        
        <NavLink end to={`/profile/${user.id}`} className={({ isActive }) => (isActive ? "text-cyan-400" : "")}>
          Profile
        </NavLink>
        
        <NavLink end to={`/cart/${user.id}`} className={({ isActive }) => (isActive ? "text-cyan-400" : "")}>
          Cart
        </NavLink>
        </>
      ) : (
        <NavLink
          to="/login"
          className="bg-green-600 text-white px-3 py-1 rounded-md "
        >
          Login
        </NavLink>
      )}
    </div>
    
    
  );
};

export default Navbar;
