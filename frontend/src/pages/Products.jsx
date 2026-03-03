import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { asyncUpdateUser } from "../store/actions/userAction";
import InfiniteScroll from "react-infinite-scroll-component";
import { Suspense } from "react";
import { loadlazyproduct } from "../store/reducers/productSlice";
import useInfiniteProducts from "../utils/useInfiniteProducts";
import { lazy } from "react";
import { asyncLoadProducts } from "../store/actions/productAction";
import { useEffect } from "react";

const ProductTemplate = lazy(() => import("../components/ProductTemplate"));

const Products = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.userReducer.user);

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

    console.log("Updated Cart:", copyUser.cart);
    dispatch(asyncUpdateUser(copyUser.id, copyUser));
    navigate(`/cart/${user.id}`);
  };

  const { product, hasMore, fetchProducts } = useInfiniteProducts();

  return (
    <InfiniteScroll
      dataLength={product?.length || 0}
      next={fetchProducts}
      hasMore={hasMore}
      loader={<h4>Loading...</h4>}
      endMessage={
        <p style={{ textAlign: "center" }}>
          <b>Yay! You have seen it all</b>
        </p>
      }
    >
      <div className="w-full min-h-screen flex flex-wrap gap-4 p-6">
        <Suspense
          fallback={
            <h1 className="text-3xl text-yellow-500 text-center">
              LOADING.....
            </h1>
          }
        >
          {product?.map((product) => (
            <ProductTemplate key={product.id} product={product} />
          ))}
        </Suspense>
      </div>
      )
    </InfiniteScroll>
  );
};

export default Products;
