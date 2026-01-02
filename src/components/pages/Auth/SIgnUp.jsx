import { Link } from 'react-router';
import img from '../../../assets/others/authentication.png'
import img2 from '../../../assets/others/authentication2.png'
import { useForm } from 'react-hook-form';
import { useContext } from 'react';
import { AuthContext } from '../../../context/AuthProvider';

const SIgnUp = () => {
    const {createUser} = useContext(AuthContext);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()
    const onSubmit = (data) =>{
     console.log(data)
        createUser(data.email, data.password)
        .then( result => {
            const loggedUser = result.user;
            console.log(loggedUser);
        })
}
    return (
        <div style={{ backgroundImage: `url(${img})` }} className='h-screen bg-cover bg-center bg-no-repeat py-20'>
            <div className='max-w-[1270px]   mx-auto bg-cover bg-center bg-no-repeat flex flex-col md:flex-row justify-around  py-20 ' style={{ backgroundImage: `url(${img})`, boxShadow: "5px 10px 5px 10px rgba(0, 0, 0, 0.2)" }}>
                <img src={img2} alt="" className='w-full md:w-1/3 h-auto object-contain' />
                <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col space-y-5 px-4 '>
                    <h2 className='text-3xl font-semibold text-center'>SignUP Now!</h2>
                    <div className='flex flex-col space-y-2'>
                        <p className='text-xl font-semibold'>Name</p>
                        <input type="text"{...register("name",{ required: true })} name="name" id="" placeholder='Enter your Name' className='w-full sm:w-[300px] md:w-[380px] lg:w-[450px] p-2 rounded-xl border border-gray-500' />
                        {errors.name && <span className='text-red-600'>This field is required</span>}
                    </div>
                    <div className='flex flex-col space-y-2'>
                        <p className='text-xl font-semibold'>Email</p>
                        <input type="email"{...register("email",{ required: true })} name="email" id="" placeholder='Enter your Email' className='w-full sm:w-[300px] md:w-[380px] lg:w-[450px] p-2 rounded-xl border border-gray-500' />
                        {errors.email && <span className='text-red-600'>This field is required</span>}
                    </div>
                    <div className='flex flex-col space-y-2'>
                        <p className='text-xl font-semibold'>Password</p>
                        <input type="password"{...register("password",{ required: true,minLength: 6 })} name="password" id="" placeholder='Enter the Password' className='w-full sm:w-[300px] md:w-[380px] lg:w-[450px] p-2 rounded-xl border border-gray-500' />
                        {errors.password?.type === 'minLength'&& <span className='text-red-600'>Password must be 6 characters</span>}
                    </div>
                    <input type="submit" value="Sign UP" className=' border border-transparent transition-all duration-300 ease-out hover:border-[#D1A054] hover:bg-transparent rounded-xl py-2 bg-[#D1A054] text-white font-semibold hover:text-[#D1A054] ' />
                    <p className='text-center text-[#D1A054]'><small><Link to='/login'>Back to the logIn page</Link></small></p>
                </form>
            </div>
        </div>
    );
};

export default SIgnUp;