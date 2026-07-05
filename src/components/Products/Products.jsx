import { useState, useEffect, useContext, useMemo } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import ProductItem from "../ProductItem/ProductItem";
import { CartContext } from "../../../Context/CartContext";

export default function Products() {
  const { addProductToCart } = useContext(CartContext);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get("https://ecommerce.routemisr.com/api/v1/products"),
      axios.get("https://ecommerce.routemisr.com/api/v1/categories"),
    ])
      .then(([productsRes, categoriesRes]) => {
        setProducts(productsRes.data.data);
        setCategories(categoriesRes.data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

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

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === "all" || p.category?._id === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, activeCategory]);

  return (
    <div className="mt-24 container mx-auto px-4 pb-16 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full sm:w-72 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
      </div>

      {/* Category filter, sourced straight from the categories API */}
      {categories.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 -mx-1 px-1">
          <button
            onClick={() => setActiveCategory("all")}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
              activeCategory === "all"
                ? "bg-black text-white border-black"
                : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => setActiveCategory(cat._id)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                activeCategory === cat._id
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500"></div>
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-y-10 gap-x-6">
          {filtered.map((product) => (
            <ProductItem key={product._id} addCart={addToCart} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 py-10 text-center">
          No products match your search.
        </p>
      )}
    </div>
  );
}
