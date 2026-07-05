import { useState, useEffect, useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import ProductDetailsSkeleton from '../ProductDetailsSkeleton/ProductDetailsSkeleton'
import styles from './ProductDetails.module.css'
import { useQuery } from '@tanstack/react-query'
import { CartContext } from "../../../Context/CartContext";
import toast from 'react-hot-toast'

export default function ProductDetails() {
  let { id } = useParams()
  let { addProductToCart } = useContext(CartContext)
  const [mainImage, setMainImage] = useState(null)

  async function getProductDetails() {
    return await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
  }

  const { data: productObj, isLoading, isError } = useQuery({
    queryKey: ['productDetails', id],
    queryFn: getProductDetails,
    select: (data) => data.data.data,
  })

  
  // ================= دالة إضافة المنتج للسلة =================
  function addToCartItem() {
    // إظهار لودينج أثناء الإضافة (اختياري وشيك)
    const loadingToastId = toast.loading('Adding to cart...');

    addProductToCart(id, productObj)
      .then((res) => {
        // إخفاء اللودينج
        toast.dismiss(loadingToastId);

        if (res?.data?.status === 'success' || res?.status === 200) {
           toast.success('Product added successfully to your cart');
        } else {
           toast.error('Failed to add product');
        }
      })
      .catch((err) => {
        toast.dismiss(loadingToastId);
        toast.error('Error adding product');
        console.error(err);
      });
  }

  function getRelatedProducts() {
    return axios.get(`https://ecommerce.routemisr.com/api/v1/products`);
  }

  const { data: relatedProducts } = useQuery({
    queryKey: ['relatedProducts', productObj?.category?._id],
    queryFn: getRelatedProducts,
    enabled: !!productObj?.category?._id,
    select: (data) => {
      return data.data.data.filter((product) => 
        product.category._id === productObj?.category?._id && product._id !== id
      );
    }
  })

  useEffect(() => {
    if (productObj) {
      setMainImage(productObj.imageCover)
    }
  }, [productObj])

  if (isLoading) return <ProductDetailsSkeleton />
  if (isError) return <div className='flex justify-center items-center h-screen'><h3>Error loading product details</h3></div>

  return (
      <div className={`min-h-screen flex items-center justify-center mx-auto py-25 ${styles.bgTexture}`}>
      <main className="w-full max-w-[1200px] mx-auto p-4 md:p-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          
          <div className="lg:col-span-5 order-1 relative">
            <div className="aspect-[3/4] w-full overflow-hidden bg-white shadow-sm">
              <img 
                alt={productObj?.title} 
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700" 
                src={mainImage || productObj?.imageCover} 
              />
            </div>
          </div>

          <div className={`lg:col-span-1 order-2 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible ${styles.noScrollbar}`}>
            {productObj?.images?.map((img, index) => (
              <button 
                key={index}
                onClick={() => setMainImage(img)}
                className={`flex-shrink-0 w-16 h-20 lg:w-full lg:h-auto border overflow-hidden transition-all duration-300 ${mainImage === img ? 'border-black opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={img} className="w-full h-full object-cover" alt={`view ${index}`} />
              </button>
            ))}
          </div>

          <div className="lg:col-span-6 order-3 bg-white/50 p-6 md:p-10 backdrop-blur-sm shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
            <div className="flex justify-between items-start mb-4">
               <span className="text-gray-500 uppercase tracking-widest text-xs font-semibold">
                 {productObj?.category?.name}
               </span>
               <div className="flex text-yellow-500 text-sm">
                  <i className="fas fa-star mr-1"></i> {productObj?.ratingsAverage}
               </div>
            </div>
            <h1 className="text-3xl font-semibold text-gray-900 mb-2 uppercase tracking-wide font-serif">
              {productObj?.title}
            </h1>
            <div className="text-xl font-medium text-gray-800 mb-1">
              {productObj?.price} EGP
            </div>
            <p className="text-xs text-gray-500 mb-6 font-medium">MRP incl. of all taxes</p>
            <p className="text-sm text-gray-600 leading-relaxed mb-10">
              {productObj?.description}
            </p>
            
            <div className="mb-8">
              <label className="block text-sm text-gray-500 mb-3 tracking-wide uppercase font-bold">Size</label>
              <div className="flex flex-wrap gap-2">
                {['S', 'M', 'L', 'XL'].map((size) => (
                   <button key={size} className="w-10 h-10 flex items-center justify-center border border-gray-300 hover:border-black transition-colors text-xs font-medium">
                     {size}
                   </button>
                ))}
              </div>
            </div>

            <button onClick={addToCartItem} className="w-full cursor-pointer bg-black text-white py-4 px-6 text-sm font-bold tracking-widest hover:bg-gray-800 transition-colors uppercase shadow-lg">
              Add to Cart
            </button>
          </div>
        </div>

        {relatedProducts && relatedProducts.length > 0 && (
          <div className="mt-16 border-t pt-10 border-gray-200">
            <h2 className="text-2xl font-bold mb-8 text-gray-900 font-serif uppercase tracking-wider text-center">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {relatedProducts.slice(0, 5).map((product) => (
                 <Link key={product._id} to={`/product-details/${product._id}/${product.category._id}`} className="group block cursor-pointer">
                    <div className="aspect-[3/4] w-full overflow-hidden bg-gray-100 mb-3">
                       <img src={product.imageCover} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={product.title} />
                    </div>
                    <div className="space-y-1">
                       <h3 className="text-xs font-medium text-gray-900 truncate uppercase tracking-wide">
                         {product.title.split(" ").slice(0, 2).join(" ")}
                       </h3>
                       <p className="text-sm font-bold text-gray-900">{product.price} EGP</p>
                    </div>
                 </Link>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  )
}