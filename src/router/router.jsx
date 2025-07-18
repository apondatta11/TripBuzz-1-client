import {
    createBrowserRouter,
} from "react-router";
import Root from "../Components/Root";
import HomeLayout from "../layouts/HomeLayout";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword";
import ErrorPage from "../pages/ErrorPage";
import AddPackages from "../pages/AddPackages";
import PrivateRoute from "../routes/PrivateRoute"
import AllPackages from "../pages/AllPackages";
import Details from "../pages/Details";
import BookNow from "../pages/BookNow";
import MyBookings from "../pages/MyBookings";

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
            path:'/mybookings',
            element:<PrivateRoute><MyBookings></MyBookings></PrivateRoute>
        },
        {
            path: '/bookings/:id',
            element: <PrivateRoute>
                <BookNow></BookNow>
            </PrivateRoute>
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