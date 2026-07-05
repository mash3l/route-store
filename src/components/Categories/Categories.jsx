import { useState, useEffect } from "react";
import axios from "axios";
// مش محتاجين ملف CSS خارجي، هنعتمد على Tailwind
// import styles from './Categories.module.css';

export default function Categories() {
  const [categories, setCategories] = useState([]);

  function getCategories() {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/categories`)
      .then(({ data }) => {
        setCategories(data.data);
      })
      .catch(() => {});
  }

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <div className="container mx-auto py-20 px-4">
      <h2 className="text-3xl font-bold mb-8 text-gray-800 border-b-2 border-orange-400 w-fit pb-2">
        Browse Categories
      </h2>

      {/* Grid System:
         - grid-cols-2: الموبايل (صورتين جنب بعض)
         - md:grid-cols-5: التابلت (5 صور)
         - xl:grid-cols-10: الشاشات الكبيرة (10 صور زي ما طلبت)
      */}
      {categories.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-10 gap-4 justify-center">
          {categories.map((category) => (
            <div
              key={category._id}
              className="group cursor-pointer flex flex-col items-center"
            >
              {/* Arch-shaped image frame */}
              <div className="w-full aspect-[4/5] bg-gray-50 rounded-t-full p-4 flex items-end justify-center shadow-sm group-hover:shadow-lg group-hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
                <img
                  src={category.image}
                  className="w-24 h-24 object-contain group-hover:scale-110 transition-transform duration-300"
                  alt={category.name}
                />
              </div>

              {/* الاسم */}
              <h3 className="text-center mt-2 text-sm font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
        </div>
      )}
    </div>
  );
}
