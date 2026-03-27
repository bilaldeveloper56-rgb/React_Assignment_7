import React from 'react'

const DashboardLayout = ({avater, title, value, children}) => {
  return (
    <div className='bg-white flex flex-col gap-2 px-10 py-5 rounded hover:cursor-pointer hover:shadow-2xl'>
        <div className='flex gap-3'>
         <button className='bg-gray-200 rounded py-1 px-2 text-2xl'>{avater}</button>
        <h1 className='font-semibold text-2xl'>{title}</h1>
        </div>
        <h2 className='font-semibold text-2xl'>{value}</h2>
        <p>{children}</p>
      
    </div>
  )
}

export default DashboardLayout