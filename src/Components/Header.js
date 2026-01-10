import React from 'react'

const Header = (props) => {
  const {title} = props;
  return (
    <div className="flex justify-between border-1 border-black bg-[#119cd8]  p-2 mb-1 shadow-lg">
     
       <ul className="flex">
          <li className="p-2.5 m-2.5 font-semibold">{title}</li>
          <li className="p-2.5 m-2.5 font-semibold cursor-pointer">Home</li>
          <li className="p-2.5 m-2.5 font-semibold cursor-pointer">About</li>
          
      </ul>
     
      <form className='flex items-center gap-2'>
        <input className='border border-solid border-black rounded-md px-3 py-0.5 bg-white text-center' type='search' placeholder='Search'/>
        <button  type="submit" className='search-btn bg-amber-100 px-3 py-0.5 m-3 rounded-lg border border-solid border-black cursor-pointer'>Search</button>
      </form>
     

    </div>
  )
}

export default Header
