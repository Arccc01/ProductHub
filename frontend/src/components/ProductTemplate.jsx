import { Link } from "react-router-dom"

const ProductTemplate = ({product}) => {
  return (
    <div
        key={product.id}
        className="w-full h-[360px] sm:w-[48%] md:w-[30%] lg:w-[22%] border rounded-xl shadow-sm p-4 m-2 
        flex flex-col justify-between hover:shadow-lg transition"
      >
        {/* Top Content */}
        <div className="flex flex-col gap-2">
          <img
            className="w-full h-25 object-contain"
            src={product.image}
            alt={product.title}
          />

          <h1 className="font-bold text-lg line-clamp-2">{product.title}</h1>

          <small className="text-gray-600">
            {product.description.slice(0, 100)}
            <Link
              className="text-blue-500 font-semibold"
              to={`/product/${product.id}`}
            >
              {" "}
              more...
            </Link>
          </small>
        </div>

        {/* Bottom Content */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <p className="font-semibold text-green-600">${product.price}</p>
            <p className="text-sm text-gray-500 capitalize">{product.category}</p>
          </div>

          <button onClick={()=>addToCardHandler(product)} className="bg-blue-600 text-white px-4 py-2 cursor-pointer rounded-lg hover:bg-blue-800 transition">
            Add to cart
          </button>
        </div>
      </div>
  )
}

export default ProductTemplate
