import { nanoid } from "@reduxjs/toolkit";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { asyncCreateProduct } from "../../store/actions/productAction";

const CreateProduct = () => {
  const {register,reset,handleSubmit} = useForm()
    const dispatch = useDispatch()
    const navigate = useNavigate()
  
    const createProductHandler = (product)=>{
      product.id = nanoid()
      console.log(product)
      dispatch(asyncCreateProduct(product))
      navigate('/products')
    }

    return (
  <div className="min-h-screen flex justify-center items-center text-white">
    <form
      onSubmit={handleSubmit(createProductHandler)}
      className="w-[90%] sm:w-[70%] md:w-[50%] lg:w-[40%] bg-zinc-800 p-8 rounded-2xl shadow-lg flex flex-col gap-6"
    >
      <h1 className="text-2xl font-bold text-center text-cyan-400">
        Create Product
      </h1>

      <input
        {...register("image")}
        className="outline-none border border-zinc-600 bg-zinc-900 rounded-lg p-3 focus:border-cyan-400"
        type="url"
        placeholder="Enter image URL"
      />

      <input
        {...register("title")}
        className="outline-none border border-zinc-600 bg-zinc-900 rounded-lg p-3 focus:border-cyan-400"
        type="text"
        placeholder="Enter title"
      />

      <input
        {...register("price")}
        className="outline-none border border-zinc-600 bg-zinc-900 rounded-lg p-3 focus:border-cyan-400"
        type="number"
        placeholder="Enter product price"
      />

      <textarea
        {...register("description")}
        className="outline-none border border-zinc-600 bg-zinc-900 rounded-lg p-3 h-28 resize-none focus:border-cyan-400"
        placeholder="Description..."
      ></textarea>

      <input
        {...register("category")}
        className="outline-none border border-zinc-600 bg-zinc-900 rounded-lg p-3 focus:border-cyan-400"
        type="text"
        placeholder="Enter category"
      />

      <button className="bg-cyan-500 hover:bg-cyan-600 transition rounded-lg text-lg font-semibold py-2">
        Create Product
      </button>
    </form>
  </div>
);

}

export default CreateProduct
