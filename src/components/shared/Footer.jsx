import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";

const Footer = () => {
    return (
        <div className="text-white">
            <div className="flex flex-row  w-full ">
                <div className="bg-[#2e3f56] text-center py-10  flex-1  ">
                    <h2 className="text-2xl font-semibold mb-3">CONTACT US</h2>
                    <div className="flex flex-col space-y-1">
                        <p>123 ABS Street, Uni 21, Bangladesh</p>
                        <p>+88 123456789</p>
                        <p>Mon - Fri: 08:00 - 22:00</p>
                        <p>Sat - Sun: 10:00 - 23:00</p>
                    </div>
                </div>
                <div className="bg-[#111828] text-center flex-1 flex flex-col space-y-5 items-center py-10">
                    <h2 className="text-2xl font-semibold">Follow US</h2>
                    <p>Join us on social media</p>
                    <div className="flex flex-row items-center gap-5"><FaFacebookF className="text-2xl"/><FaInstagram className="text-2xl"/><CiTwitter className="text-3xl"/></div>
                </div>
            </div>

            <p className="bg-black text-center py-2">Copyright © {new Date().getFullYear()} - All right reserved by ACME Industries Ltd</p>

        </div>
    );
};

export default Footer;