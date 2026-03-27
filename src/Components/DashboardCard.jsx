import React from 'react'
import DashboardLayout from './DashboardLayout'

const DashboardCard = () => {
  return (
    <div className='bg-gray-100 lg:px-15 px-5 py-5 flex flex-col gap-5'>
        <h1 className='text-2 font-semibold'>Welcome back, Sir!</h1>
    <div className='grid xl:grid-cols-2 grid-cols-1 lg:gap-15 gap-10 h-[100vh] place-content-baseline'>
        <DashboardLayout avater={"👤"} title={"Total Users"} value={1204}> Active users this month </DashboardLayout>
        <DashboardLayout avater={"📁"} title={"Total Projects"} value={56}>Projects completed </DashboardLayout>
        <DashboardLayout avater={"💲"} title={"Revenue"} value={"$3200"}>Last 30 Days Revenue </DashboardLayout>
        <DashboardLayout avater={"📈"} title={"Active Sessions"} value={320}>Live session now</DashboardLayout>
    </div>
    </div>
  )
}

export default DashboardCard