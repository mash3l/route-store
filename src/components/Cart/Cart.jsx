import { useState, useEffect, useContext } from 'react';
import { CartContext } from '../../../Context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Cart() {

  const { getLoggedUserCart, updateCartItemCount, deleteCartItem, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [cartDetails, setCartDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingItemId, setLoadingItemId] = useState(null); 

  // جلب الكارت
  async function getCartItems() {
    setIsLoading(true);
    let response = await getLoggedUserCart();
    if (response?.data?.status === 'success') {
      setCartDetails(response.data.data);
    }
    setIsLoading(false);
  }

  // تحديث العدد
  async function updateCount(id, count) {
    setLoadingItemId(id);
    
    if (count <= 0) {
        await deleteItem(id);
    } else {
        let response = await updateCartItemCount(id, count);
        if (response?.data?.status === 'success') {
            setCartDetails(response.data.data); 
            toast.success("Cart updated");
        } else {
            toast.error("Error updating cart");
        }
    }
    setLoadingItemId(null);
  }

  // حذف منتج واحد
  async function deleteItem(id) {
    setLoadingItemId(id);
    let response = await deleteCartItem(id);
    if (response?.data?.status === 'success') {
        setCartDetails(response.data.data);
        toast.success("Item removed");
    }
    setLoadingItemId(null);
  }

  // 2. دالة مسح السلة بالكامل
  async function clearAllCart() {
    let response = await clearCart();
    if (response?.data?.message === "success") {
        setCartDetails(null); // تفريغ البيانات من الشاشة
        toast.success("Cart Cleared Successfully");
    } else {
        toast.error("Failed to clear cart");
    }
  }

  // Cart items can be added while logged out (stored locally). Checking out
  // still requires an account, so guests are sent to sign in first; their
  // cart is preserved and merged automatically once they log in.
  function goToCheckout() {
    const isLoggedIn = !!localStorage.getItem('userToken');
    if (!isLoggedIn) {
      toast.error('Please sign in to complete your order');
      navigate('/login');
      return;
    }
    navigate('/checkout');
  }

  useEffect(() => {
    getCartItems();
  }, []);

  if (isLoading) return (
    <div className="flex justify-center items-center h-screen ">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
    </div>
  );

  return (
    <>
      <div className="container mt-22 mx-auto px-4 py-10 max-w-6xl">
        
        {/* ================= Steps Design ================= */}
        <div className="flex items-center justify-center mb-16">
            <div className="flex items-center w-full max-w-3xl">
                {/* Step 1: Cart (Active) */}
                <div className="flex flex-col items-center relative">
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold text-sm shadow-lg z-10">
                        1
                    </div>
                    <span className="absolute -bottom-8 text-xs font-bold text-blue-600 uppercase tracking-wider">Cart</span>
                </div>
                
                <div className="flex-auto border-t-2 border-gray-200 mx-4"></div>

                {/* Step 2: Checkout */}
                <div className="flex flex-col items-center relative">
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white border-2 border-gray-300 text-gray-400 font-bold text-sm z-10">
                        2
                    </div>
                    <span className="absolute -bottom-8 text-xs font-bold text-gray-400 uppercase tracking-wider">Checkout</span>
                </div>

                <div className="flex-auto border-t-2 border-gray-200 mx-4"></div>

                {/* Step 3: Order */}
                <div className="flex flex-col items-center relative">
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white border-2 border-gray-300 text-gray-400 font-bold text-sm z-10">
                        3
                    </div>
                    <span className="absolute -bottom-8 text-xs font-bold text-gray-400 uppercase tracking-wider">Order</span>
                </div>
            </div>
        </div>

        <h1 className="text-3xl font-black text-black mb-12 text-center uppercase tracking-[0.2em]">
            Shopping Bag ({cartDetails?.products?.length || 0})
        </h1>

        {cartDetails?.products?.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* قسم المنتجات */}
            <div className="flex-1">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200 text-xs font-bold uppercase tracking-widest text-gray-400">
                      <th className="py-4 px-2">Product</th>
                      <th className="py-4 px-2 text-center">Qty</th>
                      <th className="py-4 px-2 text-right">Price</th>
                      <th className="py-4 px-2"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartDetails.products.map((item) => {
                      if (!item.product) return null; 

                      return (
                        <tr 
                          key={item._id} 
                          className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/50 transition-colors"
                        >
                          {/* تفاصيل المنتج */}
                          <td className="py-6 px-2 align-top">
                            <div className="flex gap-4">
                                <div className="w-24 h-32 overflow-hidden bg-gray-100 flex-shrink-0">
                                  <img 
                                      src={item.product.imageCover} 
                                      className="w-full h-full object-cover" 
                                      alt={item.product.title} 
                                  />
                                </div>
                                <div className="flex flex-col justify-between py-1">
                                    <div>
                                      <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
                                          {item.product.title?.split(" ").slice(0, 3).join(" ")}
                                      </h3>
                                      <p className="text-xs text-gray-500 mt-1">{item.product.category?.name}</p>
                                    </div>
                                </div>
                            </div>
                          </td>

                          {/* التحكم في العدد */}
                          <td className="py-6 px-2 align-top">
                             <div className="flex items-center justify-center h-full">
                                <div className="flex items-center border border-gray-300 rounded-md overflow-hidden bg-white">
                                  <button 
                                    onClick={() => updateCount(item.product.id, item.count - 1)}
                                    disabled={loadingItemId === item.product.id}
                                    className={`w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors border-r border-gray-200 ${loadingItemId === item.product.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                                  >
                                    {loadingItemId === item.product.id ? 
                                       <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-gray-600"></div> : 
                                       <i className="fa-solid fa-minus text-xs"></i>
                                    }
                                  </button>
                                  <span className="w-12 h-9 flex items-center justify-center text-sm font-semibold text-gray-900">
                                      {item.count}
                                  </span>
                                  <button 
                                    onClick={() => updateCount(item.product.id, item.count + 1)}
                                    disabled={loadingItemId === item.product.id}
                                    className={`w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors border-l border-gray-200 ${loadingItemId === item.product.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                                  >
                                    {loadingItemId === item.product.id ? 
                                       <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-gray-600"></div> : 
                                       <i className="fa-solid fa-plus text-xs"></i>
                                    }
                                  </button>
                                </div>
                             </div>
                          </td>

                          {/* السعر */}
                          <td className="py-6 px-2 text-right align-top font-bold text-sm">
                            <div className="flex flex-col justify-start h-full pt-1">
                                <span>{item.price * item.count} EGP</span>
                                {item.count > 1 && <span className="text-xs text-gray-400 font-normal mt-1">{item.price} each</span>}
                            </div>
                          </td>

                          {/* زر الحذف */}
                          <td className="py-6 px-2 text-right align-top">
                            <button 
                                onClick={() => deleteItem(item.product.id)}
                                className="text-gray-400 hover:text-red-600 transition-colors p-2"
                            >
                                <i className="fa-solid fa-xmark text-lg"></i>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ملخص الطلب */}
            <div className="w-full lg:w-80 flex-shrink-0">
                <div className="bg-gray-50 p-6 sticky top-24">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-gray-200 pb-2">
                        Order Summary
                    </h2>
                    
                    <div className="space-y-3 mb-6">
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Subtotal</span>
                            <span>{cartDetails.totalCartPrice} EGP</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Shipping</span>
                            <span className="text-xs">(Calculated at checkout)</span>
                        </div>
                    </div>

                    <div className="flex justify-between items-center mb-8 border-t border-gray-200 pt-4">
                        <span className="text-base font-bold text-gray-900 uppercase">Total</span>
                        <span className="text-lg font-bold text-black">{cartDetails.totalCartPrice} EGP</span>
                    </div>

                    <button
                        onClick={goToCheckout}
                        className="block text-center w-full bg-black text-white text-xs font-bold uppercase tracking-[0.15em] py-4 hover:bg-gray-800 transition-colors duration-300 mb-4"
                    >
                        Proceed to Checkout
                    </button>
                    
                    <Link to="/" className="block text-center text-xs font-medium text-gray-500 hover:text-black uppercase tracking-wide border-b border-transparent hover:border-black w-max mx-auto pb-0.5 transition-all">
                        Continue Shopping
                    </Link>

                    {/* 3. زرار مسح السلة (تم تعديله ليكون Button بدلاً من Link) */}
                    <button 
                        onClick={clearAllCart}
                        className="block w-full text-center mt-4 text-red-500 text-xs font-bold hover:text-red-700 uppercase tracking-wide transition-all"
                    >
                        <i className="fa-solid fa-trash mr-2"></i> Clear Cart
                    </button>
                    
                </div>
            </div>

          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24">
             <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <i className="fa-solid fa-bag-shopping text-3xl text-gray-400"></i>
             </div>
             <h2 className="text-xl font-bold text-gray-900 uppercase tracking-widest mb-2">Your Bag is Empty</h2>
             <p className="text-gray-500 mb-8 text-sm">Start filling it with the latest trends.</p>
             <Link to="/home" className="bg-black text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors">
                Start Shopping
             </Link>
          </div>
        )}
      </div>
    </>
  );
}