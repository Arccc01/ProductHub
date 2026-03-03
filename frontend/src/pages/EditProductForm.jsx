import { useParams,useNavigate,Outlet ,Link } from "react-router-dom"
import { useSelector,useDispatch } from "react-redux"
import { useForm } from "react-hook-form";
import { asyncUpdateProduct,asyncDeleteProduct  } from "../store/actions/productAction";

const EditProductForm = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const {id} = useParams()
    const { user, product } = useSelector((state) => ({
      user: state.userReducer.user,
      product: state.productReducer.product,
}));

    const productDetails = product.find((product)=>product.id ==id)
    
    const updateProductHandler = (product)=>{      
      dispatch(asyncUpdateProduct(id,product))
    }

    const {register,reset,handleSubmit} = useForm({
        defaultValues:{
            image : productDetails?.image,
            title : productDetails?.title,
            price : productDetails?.price,
            description : productDetails?.description,
            category : productDetails?.category
        }
    })

    const deleteHandler = () =>{
        dispatch(asyncDeleteProduct(id))
        navigate('/')
    }
  return (
    <div>
      <hr />
        <form onSubmit={handleSubmit(updateProductHandler)} className='flex flex-col p-4 mt-3' >
          <input {...register("image")}  className='outline-0 border-b w-4/5 mb-8 p-2' type="url" placeholder='Enter image URL' />
          <input {...register("title")}  className='outline-0 border-b w-4/5 mb-8 p-2' type="text" placeholder='Enter title' />
          <input {...register("price")}   className='outline-0 border-b w-4/5 mb-8 p-2 ' type="number" placeholder='Enter product price' />
          <textarea {...register("description")} className='outline-0 border-b w-9/10 mb-8 pt-5 px-2 resize-none' type="text" placeholder="Description...." ></textarea>
          <input {...register("category")}  className='outline-0 border-b w-4/5 mb-8 p-2' type="text" placeholder='Enter category' />
          <div className="flex gap-4">
            <button className="bg-green-600 w-[40%]  py-2 text-white w-3/10 rounded-lg  hover:bg-green-800 transition ">Update Product</button>
            <button type = "button" onClick={deleteHandler} className="bg-red-600 w-[40%]  py-2 text-white w-3/10 rounded-lg  hover:bg-red-800 transition ">Delete Product</button>
          </div>
          
     </form>
    </div>
  )
}

export default EditProductForm
