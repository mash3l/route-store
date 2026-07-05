import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Collections() {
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
    <section className="container mx-auto px-4 py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Shop by Collection
          </h2>
          <p className="text-gray-500 mt-1 text-sm">
            Pick a collection and find what you need in one click.
          </p>
        </div>
        <Link
          to="/collections"
          className="text-sm font-semibold text-orange-600 hover:text-orange-700 whitespace-nowrap"
        >
          View all →
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl overflow-hidden bg-white border border-gray-100">
              <div className="aspect-square bg-gray-100 animate-pulse" />
              <div className="p-3 space-y-2">
                <div className="h-3 w-3/4 bg-gray-100 rounded animate-pulse" />
                <div className="h-3 w-1/2 bg-gray-100 rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {collections.slice(0, 6).map((item) => (
            <Link
              key={item._id}
              to={`/collections/${item._id}`}
              state={{ name: item.name }}
              className="group block rounded-xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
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
    </section>
  );
}
