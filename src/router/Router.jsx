
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import View from "../views/View";

const router = createBrowserRouter([
    {
        path:"/",
        element:<View/>
    }
]);

export default function Router(){
    return <RouterProvider router={router}/>
}