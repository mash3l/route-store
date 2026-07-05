import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function CollectionsPage() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/categories")
      .then(({ data }) => {
        setCollections(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="mt-24 container mx-auto px-4 pb-16 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">All Collections</h1>
      <p className="text-gray-500 mb-8">Browse every collection in the store.</p>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {collections.map((item) => (
            <Link
              key={item._id}
              to={`/collections/${item._id}`}
              state={{ name: item.name }}
              className="group block rounded-xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="aspect-square bg-gray-50 overflow-hidden flex items-center justify-center p-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-3 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-gray-900 truncate">
                  {item.name}
                </h3>
                <span className="text-xs text-orange-600 font-medium">
                  Shop now
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
