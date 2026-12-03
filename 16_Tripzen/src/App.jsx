import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import MainLayout from './router/MainLayout'
import CarouselComponents from './components/Home'
const App = () => {


  const router = createBrowserRouter([{
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <CarouselComponents />
      }
    ]
  }])
  return (

    <RouterProvider router={router}>

    </RouterProvider>
  )
}

export default App