import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
const Products = lazy(() => import("../pages/Products"));
const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/Register"));
const ProductDetails = lazy(() => import("../pages/ProductDetails"));
const EditProductForm = lazy(() => import("../pages/EditProductForm"));
const UserProfile = lazy(() => import("../pages/user/userProfile"));
const CreateProduct = lazy(() => import("../pages/admin/CreateProduct"));
const Cart = lazy(() => import("../pages/Cart"));
const AuthWrapper = lazy(()=> import("./AuthWrapper.jsx"))


const MainRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Products />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route
        path="/product/:id"
        element={
          <AuthWrapper>
            <ProductDetails />
          </AuthWrapper>
        }
      >
        <Route
          path="edit"
          element={
            <AuthWrapper>
              <EditProductForm />
            </AuthWrapper>
          }
        />
      </Route>

      <Route
        path="/profile/:id"
        element={
          <AuthWrapper>
            <UserProfile />
          </AuthWrapper>
        }
      />

      <Route
        path="/admin/create-product"
        element={
          <AuthWrapper>
            <CreateProduct />
          </AuthWrapper>
        }
      />
      <Route
        path="/cart/:id"
        element={
          <AuthWrapper>
            <Cart/>
          </AuthWrapper>
        }
      />
    </Routes>
  );
};

export default MainRoutes;