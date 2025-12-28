import React from 'react'
import Navber from '../components/home/Navber'
import { Outlet } from 'react-router'

const Rootlayout = () => {
  return (
    <>
    <Navber/>
    <Outlet/>
    </>
  )
}

export default Rootlayout