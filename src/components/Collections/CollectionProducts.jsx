import { useState, useEffect, useContext } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import ProductItem from "../ProductItem/ProductItem";
import { CartContext } from "../../../Context/CartContext";

export default function CollectionProducts() {
  const { id } = useParams();
  const location = useLocation();
  const { addProductToCart } = useContext(CartContext);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState(location.state?.name || "Collection");

  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/products?category=${id}`)
      .then(({ data }) => {
        setProducts(data.data);
        if (!location.state?.name && data.data?.[0]?.category?.name) {
          setName(data.data[0].category.name);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function addToCart(productId, product) {
    const toastId = toast.loading("Adding to cart...");
    try {
      const response = await addProductToCart(productId, product);
      toast.dismiss(toastId);
      if (response?.data?.status === "success") {
        toast.success("Added to cart");
      } else {
        toast.error("Failed to add product");
      }
    } catch {
      toast.dismiss(toastId);
      toast.error("Something went wrong");
    }
  }

  return (
    <div className="mt-24 container mx-auto px-4 pb-16 min-h-screen">
      <nav className="text-sm text-gray-500 mb-4">
        <Link to="/collections" className="hover:text-orange-600">
          Collections
        </Link>{" "}
        / <span className="text-gray-800 font-medium">{name}</span>
      </nav>

      <h1 className="text-3xl font-bold text-gray-900 mb-8">{name}</h1>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500"></div>
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-y-10 gap-x-6">
          {products.map((product) => (
            <ProductItem key={product._id} addCart={addToCart} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 py-10 text-center">
          No products found in this collection right now.
        </p>
      )}
    </div>
  );
}
