import img from '../../../assets/others/authentication.png'
import img2 from '../../../assets/others/authentication2.png'
const Login = () => {
    return (
        <div style={{ backgroundImage: `url(${img})` }} className='h-screen bg-cover bg-center bg-no-repeat py-20'>
            <div className='max-w-[1270px] h-full  mx-auto bg-cover bg-center bg-no-repeat flex flex-col md:flex-row justify-around  py-20 ' style={{ backgroundImage: `url(${img})`, boxShadow: "5px 10px 5px 10px rgba(0, 0, 0, 0.2)" }}>
                <img src={img2} alt="" className='md:w-1/3' />
                <form className='flex flex-col space-y-5 px-4 '>
                    <h2 className='text-3xl font-semibold text-center'>LOG IN</h2>
                    <div className='flex flex-col space-y-2'>
                        <p className='text-xl font-semibold'>Email</p>
                        <input type="email" name="" id="" placeholder='Type here' className='w-full sm:w-[300px] md:w-[380px] lg:w-[450px] p-2 rounded-xl border border-gray-500' />
                    </div>
                    <div className='flex flex-col space-y-2'>
                        <p className='text-xl font-semibold'>Password</p>
                        <input type="password" name="" id="" placeholder='Enter the Password' className='w-full sm:w-[300px] md:w-[380px] lg:w-[450px] p-2 rounded-xl border border-gray-500' />
                    </div>
                    <input type="submit" value="Log In" className=' border border-transparent transition-all duration-300 ease-out hover:border-[#D1A054] hover:bg-transparent rounded-xl py-2 bg-[#D1A054] text-white font-semibold hover:text-[#D1A054] ' />
                </form>
            </div>
        </div>
    );
};

export default Login;