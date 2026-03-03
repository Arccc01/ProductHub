import { useDispatch, useSelector } from 'react-redux'
import { asyncUpdateUser } from '../store/actions/userAction'

const Cart = () => {
  const dispatch = useDispatch()
  const user = useSelector((state)=> state.userReducer.user)

  const increaseQuantityHandler = (index,product) =>{
    const copyUser = { ...user, cart: [...(user.cart || [])] };
    console.log("Before:", copyUser.cart[index].quantity);
    copyUser.cart[index] = {
    product,
    quantity: copyUser.cart[index].quantity + 1,
  };
    console.log("After:", copyUser.cart[index].quantity);
    dispatch(asyncUpdateUser(copyUser.id,copyUser))
  }

  const decreaseQuantityHandler = (index,product) =>{
    const copyUser = { ...user, cart: [...(user.cart || [])] }
    if (copyUser.cart[index].quantity === 1) {
    copyUser.cart.splice(index, 1);
  }
  else{
    copyUser.cart[index] = {
    product,
    quantity: copyUser.cart[index].quantity - 1,
  }
  
  };
    
    dispatch(asyncUpdateUser(copyUser.id,copyUser))
  }

  const renderedItems = user.cart.map((item, index) => {
  return (
    <li
      key={item?.product?.id}
      className="mb-5 bg-zinc-800 rounded-xl p-4 shadow-md"
    >
      <div className="grid grid-cols-4 items-center gap-6">
        
        {/* Image */}
        <div className="flex justify-center">
          <img
            className="h-[7vmax] w-[7vmax] object-contain"
            src={item?.product?.image}
            alt=""
          />
        </div>

        {/* Title */}
        <div className="col-span-1">
          <h1 className="font-bold text-white line-clamp-2">
            {item?.product?.title}
          </h1>
          <p className="text-sm text-gray-400">{item?.product?.category}</p>
        </div>

        {/* Price */}
        <div className="text-center font-semibold text-green-400 text-lg">
          ${item?.product?.price}
        </div>

        {/* Quantity Buttons */}
        <div className="flex justify-end">
          <div className="flex items-center gap-3 bg-zinc-700 px-3 py-2 rounded-lg">
            <button
              onClick={() => decreaseQuantityHandler(index, item.product)}
              className="text-2xl text-white hover:text-red-400"
            >
              -
            </button>

            <span className="bg-stone-500 px-4 py-1 rounded-md text-white font-semibold">
              {item.quantity}
            </span>

            <button
              onClick={() => increaseQuantityHandler(index, item.product)}
              className="text-xl text-white hover:text-green-400"
            >
              +
            </button>
          </div>
        </div>

      </div>
    </li>
  );
});


  return (
    <ul className="min-h-screen w-full flex flex-col gap-4 px-10 py-8">
      {user.cart.length>0 ? (renderedItems) : <h1 className='text-xl text-center'>Card is empty</h1>}
    </ul>
  )
}

export default Cart
