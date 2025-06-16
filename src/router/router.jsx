import {
    createBrowserRouter,
} from "react-router";
import Root from "../Components/Root";
import HomeLayout from "../layouts/HomeLayout";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword";

export const router = createBrowserRouter([
{
    path: "/",
    Component: Root,
    children: [
        {
            index: true,
            Component: HomeLayout,
        },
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