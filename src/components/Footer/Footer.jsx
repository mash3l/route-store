import { Link } from "react-router-dom";
import paypal from "../../assets/images/PayPal.png";
import googlePlay from "../../assets/images/get-it-on-google-play-badge.png";
import appStore from "../../assets/images/get-it-on-apple-store.png";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">FreshCart</h3>
            <p className="text-sm text-gray-400">
              Your everyday online store. Quality products, fair prices,
              and fast delivery across Egypt.
            </p>
          </div>

          {/* Shop links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products" className="hover:text-orange-500">All Products</Link></li>
              <li><Link to="/collections" className="hover:text-orange-500">Collections</Link></li>
              <li><Link to="/brands" className="hover:text-orange-500">Brands</Link></li>
              <li><Link to="/cart" className="hover:text-orange-500">Cart</Link></li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-orange-500">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-orange-500">Contact</Link></li>
              <li><Link to="/allorders" className="hover:text-orange-500">My Orders</Link></li>
            </ul>
          </div>

          {/* Payment + app */}
          <div>
            <h4 className="text-white font-semibold mb-3">Get the App</h4>
            <div className="flex flex-col gap-2">
              <img src={googlePlay} alt="Get it on Google Play" className="w-32" />
              <img src={appStore} alt="Download on the App Store" className="w-32" />
            </div>
            <div className="mt-4 flex items-center gap-2">
              <img src={paypal} alt="PayPal accepted" className="h-6" />
              <span className="text-xs text-gray-400">& Cash on Delivery</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} FreshCart. All rights reserved.
          </p>
          <div className="flex gap-4 text-gray-400">
            <a href="#" aria-label="Facebook" className="hover:text-orange-500"><i className="fa-brands fa-facebook"></i></a>
            <a href="#" aria-label="Instagram" className="hover:text-orange-500"><i className="fa-brands fa-instagram"></i></a>
            <a href="#" aria-label="Twitter" className="hover:text-orange-500"><i className="fa-brands fa-twitter"></i></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
