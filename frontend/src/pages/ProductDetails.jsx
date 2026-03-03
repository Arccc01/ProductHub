import { useParams,useNavigate,Outlet ,Link } from "react-router-dom"
import { useSelector,useDispatch } from "react-redux"
import { useForm } from "react-hook-form";
import { asyncUpdateProduct,asyncDeleteProduct  } from "../store/actions/productAction";
import { useEffect } from "react";
import { asyncUpdateUser } from "../store/actions/userAction";


const ProductDetails = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const {id} = useParams()
    const { user, product } = useSelector((state) => ({
  user: state.userReducer.user,
  product: state.productReducer.product,
}));

    const productDetails = product.find((product)=>product.id ==id)

    const addToCardHandler = (product) => {
      if (!user) {
        alert("Please login first");
        return;
      }
      const copyUser = { ...user, cart: [...(user.cart || [])] };
    
      const x = copyUser.cart.findIndex((c) => c?.product?.id === product?.id);
    
      if (x === -1) {
        copyUser.cart.push({ product, quantity: 1 });
      } else {
        copyUser.cart[x] = {
          ...copyUser.cart[x],
          quantity: copyUser.cart[x].quantity + 1,
        };
      }
    
      dispatch(asyncUpdateUser(copyUser.id, copyUser));
      navigate(`/cart/${id}`)
    };
    

    const {register,reset,handleSubmit} = useForm({
        defaultValues:{
            image :"" ,
            title :"",
            price : "",
            description : "",
            category :""
        }
    })

    useEffect(() => {
    if (productDetails) {
      reset({
        image: productDetails?.image,
        title:  productDetails?.title,
        price: productDetails?.price,
        description: productDetails?.description,
        category : productDetails?.category

      });
    }
  }, [productDetails, reset]);


    if (!productDetails) {
        return <h1 className="text-center mt-10 text-xl">Loading...</h1>;
}
  return (
    <div className="flex justify-center gap-5 px-50 mt-10">
       <img className="h-[400px] w-[500px] border rounded-lg p-3" src={productDetails.image}  />
      <div className="flex flex-col gap-3 ">
        <h1 className="text-2xl font-bold">{productDetails.title}</h1>
        <h1 className="font-semibold ">{productDetails.category}</h1>
        <p className="text-xl  font-semibold text-green-600">${productDetails.price}</p>
        <p className="text-gray-300 " >{productDetails.description}</p>
        <div className="flex gap-3">
        <button onClick={()=>addToCardHandler(productDetails)} className="bg-blue-600 w-[45%] text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition">Add to cart</button>
        {user?.isAdmin ? (<Link to="edit" className="bg-yellow-600 w-[45%] text-white px-4 py-2 rounded-lg hover:bg-yellow-800 transition flex justify-center">Edit</Link>):null}
        </div>
        <Outlet/>
      </div>
      
    </div>
  )
}

export default ProductDetails
