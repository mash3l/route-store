import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/brands")
      .then(({ data }) => {
        setBrands(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="mt-24 container mx-auto px-4 pb-16 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">All Brands</h1>
      <p className="text-gray-500 mb-8">Shop your favorite brands, all in one place.</p>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {brands.map((brand) => (
            <Link
              key={brand._id}
              to={`/collections`}
              className="group flex flex-col items-center justify-center bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-full aspect-square flex items-center justify-center overflow-hidden">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-sm font-medium text-gray-700 mt-3 text-center truncate w-full">
                {brand.name}
              </h3>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
