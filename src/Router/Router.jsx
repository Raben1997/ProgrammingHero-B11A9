import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Root from "../Pages/Root";
import NotFound from "../Pages/NotFound";
import Login from "../component/Login/Login";
import Register from "../component/Register/Register";
import ForgotPassword from "../component/ForgotPassword/ForgotPassword";
import MyProfile from "../Pages/MyProfile";
import PrivateRouter from "./PrivateRouter";
import EditProfile from "../Pages/EditProfile";
import CompanyDetails from "../Pages/CompanyDetails";
import Loading from "../component/Loading/Loading";
import CompanyNotFound from "../component/CompanyNotFound/CompanyNotFound";
import AboutUs from "../Pages/AboutUs";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <Root></Root>,
        children : [
            {
                index : true,
                element : <Home></Home>,
                loader : () => fetch("/companydata.json"),
                hydrateFallbackElement : <Loading></Loading>
            },
            {
                path : "/company-details/:id",
                element : <CompanyDetails></CompanyDetails>,
                loader : () => fetch("/companydata.json"),
                hydrateFallbackElement : <Loading></Loading>,
                errorElement : <CompanyNotFound></CompanyNotFound>
            },
            {
                path : "/login",
                element : <Login></Login>
            },
            {
                path : "/register",
                element : <Register></Register>
            },
            {
                path : "/forgot-password",
                element : <ForgotPassword></ForgotPassword>
            },
            {
                path : "/my-profile",
                element : <PrivateRouter><MyProfile></MyProfile></PrivateRouter>
            },
            {
                path : "/edit-profile",
                element : <PrivateRouter><EditProfile></EditProfile></PrivateRouter>
            },
            {
                path : "*",
                element : <NotFound></NotFound>
            }
        ]
    },
    {
        path : "/about-us",
        element : <AboutUs></AboutUs>
    },
    {
        path : "*",
        element : <NotFound></NotFound>
    }
]);

