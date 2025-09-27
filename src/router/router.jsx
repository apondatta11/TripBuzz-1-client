import {
    createBrowserRouter,
} from "react-router";
import Root from "../Components/Root";
import HomeLayout from "../layouts/HomeLayout";
import AuthLayout from "../layouts/AuthLayout";
import ErrorPage from "../pages/ErrorPage";
import AddPackages from "../pages/AddPackages";
import PrivateRoute from "../routes/PrivateRoute"
import AllPackages from "../pages/AllPackages";
import Details from "../pages/Details";
import BookNow from "../pages/BookNow";
import MyBookings from "../pages/MyBookings";
import ManagePackages from "../pages/ManagePackages";
import Login from "@/pages/Auth/Login/Login";
import Register from "@/pages/Auth/Register/Register";
import ForgotPassword from "@/pages/Auth/ForgotPassword/ForgotPassword";
import AboutUs from "@/pages/About";
import ForbiddenPage from "@/pages/ForbiddenPage/ForbiddenPage";


export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            {
                index: true,
                Component: HomeLayout,
            },
            {
                path: "/addpackages",
                element: <PrivateRoute>
                    <AddPackages></AddPackages>
                </PrivateRoute>,
            },
            {
                path: '/allpackages',
                element:
                    <AllPackages></AllPackages>,
            },
            {
                path: '/packages/:id',
                element: <PrivateRoute>
                    <Details></Details>
                </PrivateRoute>,
            },
            {
                path: '/mybookings',
                element: <PrivateRoute><MyBookings></MyBookings></PrivateRoute>
            },
            {
                path: '/manage-packages',
                element: <PrivateRoute>
                    <ManagePackages></ManagePackages>
                </PrivateRoute>
            },
            {
                path: '/bookings/:id',
                element: <PrivateRoute>
                    <BookNow></BookNow>
                </PrivateRoute>
            },
            {
                path: '/about',
                element: <AboutUs></AboutUs>
            },
            {
                path: '/forbidden', 
                element: <ForbiddenPage></ForbiddenPage>
            }
        ],
    },
    {
        path: "/auth",
        Component: AuthLayout,
        children: [
            {
                path: "/auth/login",
                Component: Login,
            },
            {
                path: "/auth/register",
                Component: Register,
            },
            {
                path: "/auth/forgot-password",
                Component: ForgotPassword,
            }
        ]
    },
    {
        path: "*",
        element: <ErrorPage></ErrorPage>
    },
]);