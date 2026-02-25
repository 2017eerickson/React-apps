import { Children } from "react"
import App from "./App.jsx"
import Homepage from "./pages/Homepage.jsx"
import NotFound from "./pages/NotFound.jsx"
import About from "./pages/About.jsx"
import {createBrowserRouter} from "react-router-dom"
import CharacterPage from "./pages/CharacterPage.jsx"


const router = createBrowserRouter([
    {
        path:"/",
        element: <App/>,
        children: [
            {
                index: true,
                element: <Homepage/>
            },
            {
                path: "/about",
                element: <About/>
            },
            {
                path: "/character",
                element: <CharacterPage/>
            },
            {
                path:"*",
                element: <NotFound/>
            },
        ]


    }
])

export default router