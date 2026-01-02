import { Outlet } from "react-router";
import Footer from "../components/shared/Footer";
import Navbar from "../components/shared/Navbar";
import CartProvider from "../context/CartContext";

const Layout = () => {
    return (
        <>
            <CartProvider>
                <Navbar></Navbar>
                <Outlet></Outlet>
                <Footer></Footer>
            </CartProvider>
        </>
    );
};

export default Layout;