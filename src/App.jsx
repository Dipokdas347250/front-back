import { Component } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Rootlayout from './layout/Rootlayout'
import Home from './pages/Home'

function App() {
  let routing = createBrowserRouter([
    {
      path: '/',
      Component: Rootlayout,
      children: [
        {index: true, Component: Home},
      ]
    }
  ])

  return (
   <>
    <RouterProvider router={routing} />
   </>
  )
}

export default App
