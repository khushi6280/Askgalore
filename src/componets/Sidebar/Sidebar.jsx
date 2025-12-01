import React from 'react'
import './sidebar.css'
import SidebarImg from '../../assets/SideBar.svg' 

const Sidebar = () => {
  return (
    <div className="Sidebar">
      <img src={SidebarImg} alt="sidebar" />
    </div>
  )
}

export default Sidebar
