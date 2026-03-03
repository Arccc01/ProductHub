import { nanoid } from "@reduxjs/toolkit";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { asyncRegisterUser } from "../store/actions/userAction";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const {register,reset,handleSubmit} = useForm()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const registerHandler = (data)=>{
    data.id = nanoid()
    data.isAdmin = false
    data.cart = []
    dispatch(asyncRegisterUser(data))
    navigate('/login')
  }

  return (
    <form onSubmit={handleSubmit(registerHandler)} className='flex flex-col w-1/2 ' >
    <input {...register("name")}  className='outline-0 border-b w-4/5 mb-8 p-2' type="text" placeholder='Enter Name' />
    <input {...register("username")}  className='outline-0 border-b w-4/5 mb-8 p-2' type="text" placeholder='Choose Username' />
    <input {...register("email")}   className='outline-0 border-b w-4/5 mb-8 p-2' type="email" placeholder='Enter your Email' />
    <input {...register("password")}  className='outline-0 border-b w-4/5 mb-8 p-2' type="text" placeholder='Enter password' />
    <input {...register("phone")}  className='outline-0 border-b w-4/5 mb-8 p-2' type="number" placeholder='Enter Phone No.' />
    <button className="bg-blue-500 w-1/5 rounded text-lg p-1 ">Register</button>
    
   </form>
  )
}

export default Register
