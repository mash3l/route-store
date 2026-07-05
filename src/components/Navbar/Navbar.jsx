import React, { useContext, useEffect, useState } from "react";
import logo from "../../assets/images/logo3.png";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { UserTokenContext } from "../../../Context/UserTokenContext";

// 1. استيراد CartContext (مهم جداً)
import { CartContext } from "../../../Context/CartContext";

export default function Navbar() {
  let { userToken, setUserToken } = useContext(UserTokenContext);

  // 2. استخراج عدد المنتجات من الكونتكست
  const { numOfCartItems } = useContext(CartContext);

  let navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  function logOut() {
    localStorage.removeItem("userToken");
    setUserToken(null);
    navigate("/login");
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
      }`}
    >
     <div className="container mx-auto px-6 flex flex-wrap justify-between items-center">
  <Link to="/home" className="flex items-center">
    <img
      src={logo}
      alt="Fresh Cart Logo"
      /* غيرنا الأرقام لمقاسات أصغر (w-12 بدلاً من w-16) */
      className="w-8 md:w-10 lg:w-12 object-contain" 
    />
  </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-gray-700 border border-gray-300 rounded p-1 focus:outline-none hover:bg-gray-100 transition"
        >
          <i
            className={`fa-solid ${isOpen ? "fa-xmark" : "fa-bars"} text-2xl`}
          ></i>
        </button>

        <div
          className={`${
            isOpen ? "block" : "hidden"
          } w-full lg:flex lg:w-auto lg:items-center lg:justify-between flex-grow mt-4 lg:mt-0 bg-white lg:bg-transparent p-4 lg:p-0 rounded-lg shadow-lg lg:shadow-none transition-all`}
        >
          <ul className="flex flex-col lg:flex-row justify-center gap-4 lg:gap-8 font-medium text-gray-600 lg:mx-auto">
            <li>
              <NavLink
                to="/home"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "text-orange-600 font-bold"
                    : "hover:text-orange-600 transition"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/products"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "text-orange-600 font-bold"
                    : "hover:text-orange-600 transition"
                }
              >
                Products
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/collections"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "text-orange-600 font-bold"
                    : "hover:text-orange-600 transition"
                }
              >
                Collections
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/brands"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "text-orange-600 font-bold"
                    : "hover:text-orange-600 transition"
                }
              >
                Brands
              </NavLink>
            </li>
          </ul>

          <ul className="flex flex-col lg:flex-row items-center gap-4 mt-4 lg:mt-0 font-medium text-gray-600">
            <li className="relative">
              <Link
                to="/cart"
                onClick={() => setIsOpen(false)}
                className="hover:text-orange-600 transition flex items-center"
              >
                <i className="fa-solid fa-cart-shopping text-xl"></i>
                {/* Badge: shown for guests and logged-in users alike since the
                    cart now works before login too (stored locally until sign-in) */}
                {numOfCartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                    {numOfCartItems}
                  </span>
                )}
              </Link>
            </li>

            {userToken ? (
              <li>
                <span
                  onClick={logOut}
                  className="cursor-pointer text-red-600 font-bold hover:text-red-800 transition"
                >
                  Logout
                </span>
              </li>
            ) : (
              <>
                <li>
                  <NavLink
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="hover:text-orange-600 transition"
                  >
                    Login
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700 transition"
                  >
                    Register
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
