import "./App.css";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import { MainLayout } from "./components/layout/MainLayout";
import { FetchOld } from "./pages/FetchOld";
import { FetchRq } from "./pages/FetchRq";
import { Home } from "./pages/Home";
import { IndiviPosts } from "./components/UI/IndividualPosts";

const router=createBrowserRouter([
  {
    path:"/",
    element:<MainLayout/>,
    children:[
      {
        path:"/",
        element:<Home/>
      },
      {
        path:"/trad",
        element:<FetchOld/>
      },
      {
        path:"/rq",
        element:<FetchRq/>
      },
       {
        path:"/rq/:id",
        element:<IndiviPosts/>
      }
    ]
  }
])
const queryClient=new QueryClient();
export const App=()=>{
  return (
    <QueryClientProvider client={queryClient}>
  <RouterProvider router={router}></RouterProvider>
    <ReactQueryDevtools initialIsOpen={false} />
  </QueryClientProvider>
  )
}
export default App;