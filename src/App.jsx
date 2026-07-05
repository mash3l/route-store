import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { useEffect, useState } from "react";

// Contexts
import UserTokenProvider from "../Context/UserTokenContext";
import CartContextProvider from "../Context/CartContext";

// Layout
import Layout from "./components/Layout/Layout";

// Pages
import Home from "./components/Home/Home";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import ForgetPassword from "./components/ForgetPassword/ForgetPassword";
import VerifyCode from "./components/VerifyCode/VerifyCode";
import Cart from "./components/Cart/Cart";
import Products from "./components/Products/Products";
import Categories from "./components/Categories/Categories";
import Brands from "./components/Brands/Brands";
import CollectionsPage from "./components/Collections/CollectionsPage";
import CollectionProducts from "./components/Collections/CollectionProducts";
import Checkout from "./components/Checkout/Checkout";
import Allorders from "./components/Allorders/Allorders";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import NotFound from "./components/NotFound/NotFound";

const queryClient = new QueryClient();

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "home", element: <Home /> },
      { path: "register", element: <Register /> },
      { path: "login", element: <Login /> },
      { path: "forgot-password", element: <ForgetPassword /> },
      { path: "verify-code", element: <VerifyCode /> },
      { path: "cart", element: <Cart /> },
      { path: "products", element: <Products /> },
      { path: "categories", element: <Categories /> },
      { path: "brands", element: <Brands /> },
      { path: "collections", element: <CollectionsPage /> },
      { path: "collections/:id", element: <CollectionProducts /> },
      { path: "checkout", element: <Checkout /> },
      { path: "allorders", element: <Allorders /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "product-details/:id/:categoryId", element: <ProductDetails /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <UserTokenProvider>
        <CartContextProvider>
          <RouterProvider router={routes} />
          <Toaster position="bottom-right" />
        </CartContextProvider>
        {!isOnline && (
          <div className="fixed bottom-8 right-8 z-[9999] flex items-center bg-white p-4 rounded-lg shadow-2xl border-l-4 border-red-600 transition-all duration-500">
            <div className="bg-red-100 p-2 rounded-full mr-3">
              <i className="fa-solid fa-wifi-slash text-red-600 text-xl"></i>
            </div>
            <div>
              <h4 className="text-gray-800 font-bold text-sm">You are offline</h4>
              <p className="text-gray-500 text-xs">Please check your connection.</p>
            </div>
          </div>
        )}
      </UserTokenProvider>
    </QueryClientProvider>
  );
}

export default App;
