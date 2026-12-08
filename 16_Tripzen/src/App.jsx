import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import MainLayout from './router/MainLayout'
import CarouselComponents from './components/pages/Home'
import TripList from './components/pages/Trip'
import TripDetails from './components/pages/TripDetails'

const App = () => {


  const router = createBrowserRouter([{
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <CarouselComponents />
      },
      {
        path: "trips",
        element: <TripList />
      },
      {
        path: "trips/:id",
        element: <TripDetails />
      }
    ]
  }])
  return <RouterProvider router={router}></RouterProvider>

}

export default App