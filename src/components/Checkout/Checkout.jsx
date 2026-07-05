import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import axios from 'axios';
import { CartContext } from '../../../Context/CartContext';
import toast from 'react-hot-toast';

export default function Checkout() {
  
  const { getLoggedUserCart } = useContext(CartContext);
  const [totalPrice, setTotalPrice] = useState(0);
  const [cartId, setCartId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('online'); // Default: Online
  const [isLoading, setIsLoading] = useState(false); // للتحكم في زر التحميل
  
  let navigate = useNavigate();

  // 1. دالة الدفع الذكية (Cash & Online)
  async function handlePayment(values) {
    if (!cartId) return;
    setIsLoading(true); // تشغيل اللودينج

    const token = localStorage.getItem('userToken');
    if (!token) {
        toast.error("Please login first");
        setIsLoading(false);
        return;
    }

    try {
      if (paymentMethod === 'cash') {
        // ================== دفع كاش ==================
        const response = await axios.post(
            `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
            { shippingAddress: values },
            { headers: { token } }
        );
        if (response.data.status === 'success') {
            toast.success("Order Placed Successfully 📦");
            navigate('/allorders');
        }

      } else {
        // ================== دفع أونلاين ==================
        // نستخدم window.location.origin عشان يجيب الدومين الحالي سواء localhost او vercel او غيره
        const returnUrl = window.location.origin; 
        
        const response = await axios.post(
            `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${returnUrl}`,
            { shippingAddress: values },
            { headers: { token } }
        );

        if (response.data.status === 'success') {
            toast.loading("Redirecting to payment gateway...");
            // 🛑 هنا السطر السحري: توجيه المستخدم لصفحة الدفع الخارجية
            window.location.href = response.data.session.url;
        }
      }
      
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong!");
    } finally {
        setIsLoading(false); // إيقاف اللودينج في كل الأحوال
    }
  }

  let formik = useFormik({
    initialValues: {
      details: "",
      phone: "",
      city: "",
    },
    onSubmit: handlePayment
  });

  useEffect(() => {
    async function getCart() {
       let res = await getLoggedUserCart();
       if(res?.data?.status === 'success'){
           setTotalPrice(res.data.data.totalCartPrice);
           setCartId(res.data.data._id);
       }
    }
    getCart();
  }, []);

  return (
    <>
      <div className="mt-22 bg-white min-h-screen py-10 px-4">
          <div className="max-w-6xl mx-auto">
              
            {/* Steps Design */}
            <div className="flex items-center justify-center mb-16">
                <div className="flex items-center w-full max-w-3xl">
                    <div className="flex flex-col items-center relative">
                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white font-bold text-sm z-10"><i className="fa-solid fa-check"></i></div>
                        <span className="absolute -bottom-8 text-xs font-bold text-black uppercase tracking-wider">Cart</span>
                    </div>
                    <div className="flex-auto border-t-2 border-black mx-4"></div>
                    <div className="flex flex-col items-center relative">
                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold text-sm shadow-lg z-10">2</div>
                        <span className="absolute -bottom-8 text-xs font-bold text-blue-600 uppercase tracking-wider">Checkout</span>
                    </div>
                    <div className="flex-auto border-t-2 border-gray-200 mx-4"></div>
                    <div className="flex flex-col items-center relative">
                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white border-2 border-gray-300 text-gray-400 font-bold text-sm z-10">3</div>
                        <span className="absolute -bottom-8 text-xs font-bold text-gray-400 uppercase tracking-wider">Order</span>
                    </div>
                </div>
            </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-12 mt-16">
                  
                  {/* Left Side: Form */}
                  <div className="lg:col-span-2">
                      <form onSubmit={formik.handleSubmit}>
                          <div>
                              <h2 className="text-lg text-black font-black uppercase tracking-widest mb-8 border-b border-gray-100 pb-4">
                                Delivery Details
                              </h2>
                              <div className="grid lg:grid-cols-2 gap-6">
                                  {/* Phone */}
                                  <div className="lg:col-span-2">
                                      <label htmlFor="phone" className="text-xs text-gray-500 font-bold uppercase tracking-wide block mb-2">Phone Number</label>
                                      <input 
                                        id="phone" name="phone" type="tel" 
                                        value={formik.values.phone} onChange={formik.handleChange} onBlur={formik.handleBlur}
                                        className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded focus:ring-black focus:border-black block p-3 transition-colors outline-none" 
                                        placeholder="+20 1xxxxxxxxx" required 
                                      />
                                  </div>
                                  {/* Details */}
                                  <div className="lg:col-span-2">
                                      <label htmlFor="details" className="text-xs text-gray-500 font-bold uppercase tracking-wide block mb-2">Detailed Address</label>
                                      <textarea 
                                        id="details" name="details" rows="3" 
                                        value={formik.values.details} onChange={formik.handleChange} onBlur={formik.handleBlur}
                                        className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded focus:ring-black focus:border-black block p-3 transition-colors outline-none" 
                                        placeholder="Street name, building number..." required
                                      ></textarea>
                                  </div>
                                  {/* City */}
                                  <div>
                                      <label htmlFor="city" className="text-xs text-gray-500 font-bold uppercase tracking-wide block mb-2">City</label>
                                      <input 
                                        id="city" name="city" type="text" 
                                        value={formik.values.city} onChange={formik.handleChange} onBlur={formik.handleBlur}
                                        className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded focus:ring-black focus:border-black block p-3 transition-colors outline-none" required
                                      />
                                  </div>
                              </div>
                          </div>

                          <div className="mt-16">
                              <h2 className="text-lg text-black font-black uppercase tracking-widest mb-8 border-b border-gray-100 pb-4">
                                Payment Method
                              </h2>
                              <div className="grid gap-4 lg:grid-cols-2">
                                  
                                  {/* Online Payment Option */}
                                  <label 
                                    className={`relative flex items-center justify-between p-5 bg-white border rounded-lg cursor-pointer transition-all group shadow-sm 
                                    ${paymentMethod === 'online' ? 'border-black ring-1 ring-black' : 'border-gray-200 hover:border-black'}`}
                                  >
                                      <div className="flex items-center">
                                          <input 
                                            type="radio" 
                                            name="method" 
                                            className="w-4 h-4 text-black border-gray-300 focus:ring-black accent-black" 
                                            onChange={() => setPaymentMethod('online')}
                                            checked={paymentMethod === 'online'}
                                          />
                                          <span className="ml-3 text-sm font-bold text-gray-900 group-hover:text-black">Online Payment</span>
                                      </div>
                                      <i className="fa-brands fa-cc-visa text-2xl text-blue-600 transition-colors"></i>
                                  </label>
                                  
                                  {/* Cash Payment Option */}
                                  <label 
                                    className={`relative flex items-center justify-between p-5 bg-white border rounded-lg cursor-pointer transition-all group shadow-sm 
                                    ${paymentMethod === 'cash' ? 'border-black ring-1 ring-black' : 'border-gray-200 hover:border-black'}`}
                                  >
                                      <div className="flex items-center">
                                          <input 
                                            type="radio" 
                                            name="method" 
                                            className="w-4 h-4 text-black border-gray-300 focus:ring-black accent-black" 
                                            onChange={() => setPaymentMethod('cash')}
                                            checked={paymentMethod === 'cash'}
                                          />
                                          <span className="ml-3 text-sm font-bold text-gray-900 group-hover:text-black">Cash on Delivery</span>
                                      </div>
                                      <i className="fa-solid fa-money-bill-wave text-2xl text-green-600 transition-colors"></i>
                                  </label>
                              </div>
                          </div>
                      </form>
                  </div>

                  {/* Right Side: Summary */}
                  <div className="w-full lg:w-96 flex-shrink-0">
                      <div className="bg-gray-50 p-8 sticky top-24 border border-gray-100 rounded-lg">
                          <h2 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-gray-200 pb-4">Order Summary</h2>
                          <div className="space-y-4 mb-6">
                              <div className="flex justify-between text-sm text-gray-600">
                                  <span>Subtotal</span>
                                  <span className="font-mono">{totalPrice} EGP</span>
                              </div>
                              <div className="flex justify-between text-sm text-gray-600">
                                  <span>Tax</span>
                                  <span className="text-xs bg-gray-200 px-2 py-0.5 rounded text-gray-600">Included</span>
                              </div>
                          </div>
                          <div className="flex justify-between items-center mb-8 border-t border-gray-200 pt-6">
                              <span className="text-base font-bold text-gray-900 uppercase">Total</span>
                              <span className="text-xl font-black text-black">{totalPrice} EGP</span>
                          </div>
                          <div className="space-y-4 mt-8">
                              {/* الزر الرئيسي */}
                              <button 
                                type="button" 
                                onClick={formik.handleSubmit}
                                disabled={isLoading}
                                className={`w-full py-4 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 rounded-sm flex justify-center items-center ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                              >
                                {isLoading ? (
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                ) : (
                                    paymentMethod === 'online' ? 'Proceed to Pay' : 'Place Order'
                                )}
                              </button>
                              
                              <Link to="/cart" className="block w-full text-center py-4 bg-white border border-gray-300 text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-50 transition-all rounded-sm">
                                  Back to Cart
                              </Link>
                          </div>
                      </div>
                  </div>

              </div>
          </div>
      </div>
    </>
  )
}