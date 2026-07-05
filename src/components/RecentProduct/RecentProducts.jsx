import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import ProductItem from '../ProductItem/ProductItem';
import { CartContext } from '../../../Context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function RecentProducts() {
  
  let { addProductToCart } = useContext(CartContext);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate(); 

  function getProducts() {
    axios.get('https://ecommerce.routemisr.com/api/v1/products')
      .then(({ data }) => setProducts(data.data))
      .catch(() => {});
  }

  // Add product to cart and show a rich confirmation toast
  async function addToCart(id, product) {
    const currentProduct = product || products.find(prod => prod._id === id);
    const toastId = toast.loading('Adding to cart...');

    try {
      let response = await addProductToCart(id, currentProduct);
      
      toast.dismiss(toastId); // إخفاء اللودينج

      if (response?.data?.status === 'success') {
        
        // 🎨 Premium Custom Toast
        toast.custom((t) => (
          <div
            className={`${
              t.visible ? 'animate-enter' : 'animate-leave'
            } max-w-md w-full bg-white shadow-2xl rounded-xl pointer-events-auto flex ring-1 ring-black ring-opacity-5 overflow-hidden transform transition-all hover:scale-[1.02] duration-300`}
          >
            {/* 1. صورة المنتج (كبيرة وواضحة) */}
            <div className="w-28 bg-gray-100 flex-shrink-0 relative">
               <img
                 className="w-full h-full object-cover"
                 src={currentProduct?.imageCover}
                 alt={currentProduct?.title}
               />
               {/* علامة صح صغيرة فوق الصورة */}
               <div className="absolute top-2 left-2 bg-green-500 rounded-full p-1 shadow-md">
                 <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
               </div>
            </div>

            {/* 2. المحتوى */}
            <div className="flex-1 p-4 flex flex-col justify-center">
                
                {/* الهيدر وزر الإغلاق */}
                <div className="flex justify-between items-start mb-1">
                   <h3 className="text-sm font-bold text-gray-900 line-clamp-1 pr-4">
                     {currentProduct?.title}
                   </h3>
                   <button 
                     onClick={() => toast.dismiss(t.id)} 
                     className="text-gray-400 hover:text-gray-600 transition-colors"
                   >
                     <i className="fa-solid fa-xmark text-sm"></i>
                   </button>
                </div>

                {/* السعر والوصف المختصر */}
                <p className="text-xs text-gray-500 font-medium mb-3">
                   {currentProduct?.category?.name} • <span className="text-black font-bold">{currentProduct?.price} EGP</span>
                </p>

                {/* الأزرار (أكشن بار) */}
                <div className="flex gap-2 mt-auto">
                   {/* زرار أساسي يوديك للكارت */}
                   <button 
                      onClick={() => {
                          toast.dismiss(t.id);
                          navigate('/cart');
                      }}
                      className="flex-1 bg-black text-white text-xs font-bold py-2.5 rounded-lg hover:bg-gray-800 transition-colors shadow-lg shadow-black/20"
                   >
                      Review Bag
                   </button>
                   
                   {/* زرار ثانوي يكمل تسوق (يغلق التوست) */}
                   <button 
                      onClick={() => toast.dismiss(t.id)}
                      className="px-3 bg-gray-100 text-gray-900 text-xs font-bold py-2.5 rounded-lg hover:bg-gray-200 transition-colors"
                   >
                      Keep Shopping
                   </button>
                </div>
            </div>
          </div>
        ), {
            duration: 5000,
            position: 'bottom-right',
        });

      } else {
        toast.error('Failed to add product');
      }
    } catch (err) {
      toast.dismiss(toastId);
      toast.error('Something went wrong');
      console.error(err);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Best Sellers
          </h2>
          <p className="text-gray-500 mt-1 text-sm">
            The most popular products right now.
          </p>
        </div>
        <Link to="/products" className="text-sm font-semibold text-orange-600 hover:text-orange-700 whitespace-nowrap">
          View all →
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-y-10 gap-x-6">
        {products.map((product) => (
          <ProductItem key={product._id} addCart={addToCart} product={product} />
        ))}
      </div>
    </div>
  );
}