import SectionTittle from "../../reusableComponents/SectionTittle";
import { IoReload } from "react-icons/io5";
import { PiTelegramLogo } from "react-icons/pi";

const ContactForm = () => {
    return (
        <div className="max-w-[1320px] mx-auto mb-20">
            <SectionTittle subHeading={'---Send Us Message---'} heading={'contact form'}></SectionTittle>
            <form className="bg-[#F3F3F3] p-8 flex flex-col space-y-5">
                <div className="flex flex-row gap-3  ">
                    <div className="flex-1 "><p className="mb-2">Name*</p><input type="text" name="" id="" placeholder="Enter your name " className="w-full bg-white p-2 rounded-lg" /></div>
                    <div className="flex-1 "><p className="mb-2">Email*</p><input type="email" name="" id="" placeholder="Enter your email " className="w-full bg-white p-2 rounded-lg" /></div>

                </div>
                <div ><p className="mb-2">Number*</p><input type="number" name="" id="" placeholder="Enter your number " className="w-full bg-white p-2 rounded-lg" /></div>
                <div><p className="mb-2">Message*</p><textarea className="w-full bg-white h-60 p-2 rounded-lg" name="" placeholder="write your message" id=""></textarea></div>
                {/* -------------- */}
                <div className="max-w-[350px] bg-white flex flex-row items-center justify-between px-2 py-5 border-x-4 border-gray-300">
                    <div className=" flex flex-row items-center gap-3 ">
                        <input type="checkbox" defaultChecked className="checkbox checkbox-xl" />
                        <p>I'm not a robot</p>
                    </div>
                    <IoReload className="text-3xl"/>
                </div>

                <div className="mt-10 flex  justify-center ">
                    <button className="bg-gradient-to-r from-[#835D23] to-[#B58130] px-6 py-2 text-white flex flex-row items-center gap-1">Send Message<PiTelegramLogo  className="text-xl"/></button>
                </div>
            </form>

        </div>
    );
};

export default ContactForm;