import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { useEffect } from "react";
import instance from "../api/axiosconfig";
import { loadlazyproduct } from "../store/reducers/productSlice";

const useInfiniteProducts = () => {
      const [hasMore, setHasMore] = useState(true)
      const dispatch = useDispatch()
      const product = useSelector((state) => state.productReducer.product);
      const fetchProducts = async () =>{
          try {
            const { data } = await instance.get(
    `/products?_limit=3&_start=${product?.length || 0}`
  )
            if (data.length === 0) {
              setHasMore(false); 
            }
      
            else{
              dispatch(loadlazyproduct(data))
              setHasMore(true)
            }
      
          } catch (err) {
            console.error(err)
          }
        }
      
      useEffect(()=>{
          fetchProducts()
      },[])
      return {product,hasMore,fetchProducts}
}

export default useInfiniteProducts
