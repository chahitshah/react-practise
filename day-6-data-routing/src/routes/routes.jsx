import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Product from "../pages/Product";
import ProductDetails from "../pages/ProductDetails";
import App from "../App";

export const Router = createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
            {
                index:true,
                element:<Home/>
            },
            {
                path:"/about",
                element:<About/>
            },
            {
                path:"/product",
                element:<Product/>
            },
            {
                path:"/contact",
                element:<Contact/>
            },
            {
                path:"/product/:id",
                element:<ProductDetails/>
            }
        ]
    }
])