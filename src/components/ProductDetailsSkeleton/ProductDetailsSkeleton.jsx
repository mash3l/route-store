import React from 'react'
// بما إن ملف الـ CSS جنبك في نفس الفولدر، فالمسار يفضل ./
import styles from './ProductDetailsSkeleton.module.css' 

export default function ProductDetailsSkeleton() {
  return (
    <div className={`min-h-screen flex items-center justify-center py-10 ${styles.bgTexture}`}>
      <main className="w-full max-w-[1200px] mx-auto p-4 md:p-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-pulse">
          
          {/* 1. هيكل الصورة الكبيرة */}
          <div className="lg:col-span-5 order-1 relative">
            <div className="aspect-[3/4] w-full bg-gray-200 rounded-sm"></div>
          </div>

          {/* 2. هيكل الصور المصغرة */}
          <div className="lg:col-span-1 order-2 flex lg:flex-col gap-3 overflow-hidden">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex-shrink-0 w-16 h-20 lg:w-full lg:h-auto bg-gray-200 rounded-sm"></div>
            ))}
          </div>

          {/* 3. هيكل التفاصيل */}
          <div className="lg:col-span-6 order-3 p-6 md:p-10">
            <div className="flex justify-between items-start mb-6">
               <div className="h-3 w-24 bg-gray-300 rounded"></div>
               <div className="h-4 w-12 bg-gray-300 rounded"></div>
            </div>
            <div className="h-8 w-3/4 bg-gray-300 rounded mb-4"></div>
            <div className="h-6 w-20 bg-gray-300 rounded mb-8"></div>
            <div className="space-y-3 mb-10">
              <div className="h-3 w-full bg-gray-200 rounded"></div>
              <div className="h-3 w-full bg-gray-200 rounded"></div>
              <div className="h-3 w-2/3 bg-gray-200 rounded"></div>
            </div>
            <div className="mb-8">
              <div className="h-3 w-10 bg-gray-300 rounded mb-3"></div>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((i) => (
                   <div key={i} className="w-10 h-10 bg-gray-200 rounded-sm"></div>
                ))}
              </div>
            </div>
            <div className="h-14 w-full bg-gray-300 rounded-sm"></div>
          </div>
        </div>
      </main>
    </div>
  )
}