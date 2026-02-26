import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import Blog from './Blog';

export default function BlogsTabs({ selectedCategory, setSelectedCategory, setCurrentPage }) {
    const categories = ["جميع المقالات", "إضاءة", "بورتريه", "مناظر طبيعية", "تقنيات", "معدات"];
  return (
    <div className="border-b bg-[#0A0A0A] border-zinc-800 border-t-black sticky top-25 left-0 w-full z-50">
    <div className="container ">
   <div className="flex items-center justify-between px-10 py-4 ">
      
       <div className="flex items-center gap-2 border bg-[#161616] text-white border-zinc-700 rounded-xl px-6 py-3 w-85">
        
        <input
          type="text"
          placeholder="ابحث في المقالات..."
          className="bg-transparent text-[#161616] text-lg outline-none w-full text-right placeholder:text-zinc-500"
        />
        <FontAwesomeIcon icon={faMagnifyingGlass} />
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3">
        {categories.map((cat, index) => (
  <button
    key={index}
    onClick={() => { setSelectedCategory(cat); setCurrentPage(1); }}
    className={`px-5 py-2 rounded-full text-sm transition-all ${selectedCategory === cat ? 'bg-orange-500 text-white' : 'text-zinc-300 border border-zinc-700 hover:border-orange-500 hover:text-orange-500'}`}>
    {cat}
  </button>
))}
      </div>

      {/* Search bar */}
     

    </div>
    </div>
    </div>
  )
  
}
