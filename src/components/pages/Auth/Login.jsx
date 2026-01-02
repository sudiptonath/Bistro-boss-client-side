import { useContext } from 'react';
import img from '../../../assets/others/authentication.png'
import img2 from '../../../assets/others/authentication2.png'
import { AuthContext } from '../../../context/AuthProvider';
import { Link,  useLocation, useNavigate } from 'react-router';
const Login = () => {
    const {signIn} = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/'


    const HandleLogin = event => {
        event.preventDefault();
        const form = event.target;
        const email = form.email.value;
        const password = form.password.value;
        signIn(email, password)
        .then(result => {
            const user = result.user;
            console.log(user);
            navigate(from, {replace : true})
        })
    }
    return (
        <div style={{ backgroundImage: `url(${img})` }} className='h-screen bg-cover bg-center bg-no-repeat py-20'>
            <div className='max-w-[1270px]   mx-auto bg-cover bg-center bg-no-repeat flex flex-col md:flex-row justify-around  py-20 ' style={{ backgroundImage: `url(${img})`, boxShadow: "5px 10px 5px 10px rgba(0, 0, 0, 0.2)" }}>
                <img src={img2} alt="" className='md:w-1/3' />
                <form onSubmit={HandleLogin} className='flex flex-col space-y-5 px-4 '>
                    <h2 className='text-3xl font-semibold text-center'>LOG IN</h2>
                    <div className='flex flex-col space-y-2'>
                        <p className='text-xl font-semibold'>Email</p>
                        <input type="email" name="email" id="" placeholder='Type here' className='w-full sm:w-[300px] md:w-[380px] lg:w-[450px] p-2 rounded-xl border border-gray-500' />
                    </div>
                    <div className='flex flex-col space-y-2'>
                        <p className='text-xl font-semibold'>Password</p>
                        <input type="password" name="password" id="" placeholder='Enter the Password' className='w-full sm:w-[300px] md:w-[380px] lg:w-[450px] p-2 rounded-xl border border-gray-500' />
                    </div>
                    <input type="submit" value="Log In" className=' border border-transparent transition-all duration-300 ease-out hover:border-[#D1A054] hover:bg-transparent rounded-xl py-2 bg-[#D1A054] text-white font-semibold hover:text-[#D1A054] ' />
                <p className='text-center'><small>New here ? <Link to='/signup'>Create an account</Link></small></p>
                </form>
            </div>
        </div>
    );
};

export default Login;