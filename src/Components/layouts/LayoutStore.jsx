import React from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'
import { Outlet } from 'react-router-dom'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function LayoutStore() {
  return (
    <div>
        <Navbar />
            <main className="min-h-[calc(100vh-90px)]  mt-[79.9px]">
                <Outlet />
            </main>
        <Footer/>
        <ToastContainer
  position="top-right"
  autoClose={3000}
  theme="colored"
/>
    </div>
  )
}

export default LayoutStore
