import React, { useEffect } from 'react'
import NavbarOwner  from '../../components/owner/NavbarOwner'
import Sidebar from '../../components/owner/Sidebar'
import { Outlet } from 'react-router-dom'
import Dashboard from './Dashboard'
import ManageCars from './ManageCars'
import { useAppContext } from '../../context/AppContext'


const Layout = () => {

  const {isOwner, navigate} = useAppContext()

  useEffect(()=>{
    if(!isOwner){
      navigate('/')
    }
  },[isOwner])
  return (
    <div className='flex flex-col'>
      <NavbarOwner />
      <div className='flex'>
        <Sidebar />
        <Outlet />
      </div>
    </div>
  )
}

export default Layout
/* No additional code is needed here to run the Layout component.
  Make sure this component is used in your router configuration. */
