import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { NavLink } from 'react-router-dom'


export default function Navbar() {
  return (
   
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="bg-[#161616] text-white p-4">

    <div className="container flex justify-between">
      <div>
        <h1 className="text-2xl">عدسة</h1>
        <p className="text-[#79470F] text-xl">عالم التصوير الفوتوغرافي</p>
      </div>
      <div className="rounded-full border-zinc-500 border px-8 py-3 text-center" >
        <ul className="flex gap-10 text-lg items-center text-zinc-600">
          <NavLink to="/home">الرئيسية</NavLink>
          <NavLink to="/blog">المدونة</NavLink>
          <NavLink to="/about">من نحن</NavLink>
         
        </ul>
      </div>

      <div className="flex gap-5 pt-2"> 
        <div className="hover:text-primary hover:rounded-2xl hover:border-zinc-500 hover:border hover:px-3 py-4 p-3">
           <FontAwesomeIcon icon={faMagnifyingGlass} />
        </div>
        
        <div >
          <h1 className="text-lg bg-primary rounded-4xl p-3 px-6 hover:transform hover:translate-y-0.5">ابدأ القراءة</h1>
        </div>
      </div>
    </div>

      </div>
    </nav>

    

    
  )
}
