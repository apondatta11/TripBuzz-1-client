import {
    Outlet,
    ScrollRestoration,
} from 'react-router';
import { ToastContainer } from 'react-toastify';
// import RouteChangeLoader from '../utilities/RouteChangeLoader';
import Navbar from './Navbar';
import Footer from './Footer';

const Root = () => {
    return (
        <div className="min-h-screen  bg-neutral">
            {/* <RouteChangeLoader /> */}
            <ScrollRestoration></ScrollRestoration>
            <Navbar></Navbar>
            <Outlet />
            <Footer></Footer>
            <ToastContainer />
        </div>
    );
};

export default Root;
