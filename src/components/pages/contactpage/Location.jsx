import { FiPhoneCall } from "react-icons/fi";
import SectionTittle from "../../reusableComponents/SectionTittle";
const Location = () => {
    return (
        <div className="mb-20 max-w-[1320px] mx-auto ">
            <SectionTittle heading={'our location'} subHeading={'---Visit Us---'}></SectionTittle>
           <div className="md:flex flex-row space-x-6 px-3 md:px-6">
             <div className="w-[420px] justify-center items-center border relative p-6 border-gray-300">
                <div className="absolute bg-[#D1A054] w-full flex justify-center py-8 top-0 left-0">
                    <FiPhoneCall className="text-white text-2xl font-bold" />
                </div>
                <div className="border  bg-[#F3F3F3] max-w-[360px] h-60 mx-auto text-center flex flex-col justify-center items-center space-y-3 border-gray-300">
                    <h3>PHONE</h3>
                    <p>+38 (012) 34 56 789</p>
                </div>

            </div>
            <div className="w-[420px] justify-center items-center border relative p-6 border-gray-300">
                <div className="absolute bg-[#D1A054] w-full flex justify-center py-8 top-0 left-0">
                    <FiPhoneCall className="text-white text-2xl font-bold" />
                </div>
                <div className="border  bg-[#F3F3F3] max-w-[360px] h-60 mx-auto text-center flex flex-col justify-center items-center space-y-3 border-gray-300">
                    <h3>PHONE</h3>
                    <p>+38 (012) 34 56 789</p>
                </div>

            </div>
            <div className="w-[420px] justify-center items-center border relative p-6 border-gray-300">
                <div className="absolute bg-[#D1A054] w-full flex justify-center py-8 top-0 left-0">
                    <FiPhoneCall className="text-white text-2xl font-bold" />
                </div>
                <div className="border  bg-[#F3F3F3] max-w-[360px] h-60 mx-auto text-center flex flex-col justify-center items-center space-y-3 border-gray-300">
                    <h3>PHONE</h3>
                    <p>+38 (012) 34 56 789</p>
                </div>

            </div>
           </div>
            
        </div>
    );
};

export default Location;