import { createBrowserRouter } from "react-router";
import Layout from "../layout/Layout";
import Home from "../components/pages/homepage/Home";
import Dashboard from "../components/pages/dashboard/Dashboard";
import Menu from "../components/pages/menupage/Menu";
import Shop from "../components/pages/shoppage/Shop";
import Contact from "../components/pages/contactpage/Contact";
import AuthLayout from "../layout/AuthLayout";
import Login from "../components/pages/Auth/Login";
import AddToCart from "../components/pages/order/AddToCart";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout></Layout>,
    children: [
      {
        index: true,
        element: <Home></Home>
      },
      {
        path: '/dashboard',
        element: <Dashboard></Dashboard>
      },
      {
        path:'/menu',
        element:<Menu></Menu>
      },
      {
        path:'/shop',
        element:<Shop></Shop>
      },
      {
        path:'/contact',
        element:<Contact></Contact>
      },
      {
        path:'/cart',
        element:<AddToCart></AddToCart>
      }
    ]

  },
  {
    path:"/",
    element:<AuthLayout></AuthLayout>,
    children:[
      {
        path:'/login',
        element:<Login></Login>
      }
    ]
  }
]);

export default router;