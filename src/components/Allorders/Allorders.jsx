import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Allorders() {

  useEffect(() => {
  }, []);

  return (
    <>
      <div className="mt-22 bg-white min-h-screen py-10 px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* =======================================================
              🛒 تصميم الـ Steps (الخطوة 3: Order - مكتملة)
             ======================================================= */}
          <div className="flex items-center justify-center mb-24">
              <div className="flex items-center w-full max-w-3xl">
                  {/* Step 1: Cart (Completed) */}
                  <div className="flex flex-col items-center relative">
                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white font-bold text-sm z-10">
                          <i className="fa-solid fa-check"></i>
                      </div>
                      <span className="absolute -bottom-8 text-xs font-bold text-black uppercase tracking-wider">Cart</span>
                  </div>
                  
                  {/* Line 1 (Completed) */}
                  <div className="flex-auto border-t-2 border-black mx-4"></div>

                  {/* Step 2: Checkout (Completed) */}
                  <div className="flex flex-col items-center relative">
                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white font-bold text-sm z-10">
                          <i className="fa-solid fa-check"></i>
                      </div>
                      <span className="absolute -bottom-8 text-xs font-bold text-black uppercase tracking-wider">Checkout</span>
                  </div>

                  {/* Line 2 (Completed) */}
                  <div className="flex-auto border-t-2 border-black mx-4"></div>

                  {/* Step 3: Order (Active/Completed) */}
                  <div className="flex flex-col items-center relative">
                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold text-sm shadow-lg z-10">
                          3
                      </div>
                      <span className="absolute -bottom-8 text-xs font-bold text-blue-600 uppercase tracking-wider">Order</span>
                  </div>
              </div>
          </div>
          {/* ======================================================= */}

          {/* محتوى صفحة النجاح */}
          <div className="flex flex-col items-center justify-center text-center py-12 bg-gray-50 rounded-lg border border-gray-100">
             
             {/* أيقونة صح كبيرة */}
             <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 shadow-sm">
                <i className="fa-solid fa-check text-4xl text-green-600"></i>
             </div>

             <h1 className="text-3xl font-black text-gray-900 uppercase tracking-widest mb-4">
                Thank You!
             </h1>
             
             <p className="text-gray-500 mb-2 text-lg">
                Your order has been placed successfully.
             </p>
             <p className="text-gray-400 mb-10 text-sm">
                You will receive an email confirmation shortly.
             </p>

             <div className="flex flex-col sm:flex-row gap-4">
                 <Link 
                    to="/" 
                    className="px-10 py-4 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-all shadow-lg rounded-sm"
                 >
                    Continue Shopping
                 </Link>
                 
                 {/* زرار اختياري لو عايز تعرض تفاصيل الطلبات */}
                 {/* <Link 
                    to="/profile/orders" 
                    className="px-10 py-4 bg-white border border-gray-300 text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-50 transition-all rounded-sm"
                 >
                    View My Orders
                 </Link> 
                 */}
             </div>
          </div>

        </div>
      </div>
    </>
  );
}