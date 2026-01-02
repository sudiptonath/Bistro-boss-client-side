import img from '../../../assets/home/featured.jpg'
import Button from '../../reusableComponents/Button';
import SectionTittle from '../../reusableComponents/SectionTittle';
const Featured = () => {
    return (
        <div className='bg-cover bg-center bg-fixed bg-no-repeat md:py-20 py-8 mb-20 relative text-white' style={{ backgroundImage: `url(${img})` }}>
            <div className="absolute inset-0 bg-black/50"></div>
            <div className='relative'>
                <SectionTittle subHeading={'---Check it out---'} heading={'from our menu'} ></SectionTittle>
            </div>

            <div className='max-w-[1320px] mx-auto flex flex-row justify-center items-center space-x-5  relative'>
                <div className='flex-1'>
                    <img src={img} alt="" className='h-96' />
                </div>
                <div className='flex-1 '>
                    <h3 className='text-xl font-semibold mb-1'>March 20, 2023</h3>
                    <h3 className='text-xl font-semibold mb-1'>WHERE CAN I GET SOME?</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error voluptate facere, deserunt dolores maiores quod nobis quas quasi. Eaque repellat recusandae ad laudantium tempore consequatur consequuntur omnis ullam maxime tenetur.</p>
                    <div className='flex justify-start'>
                    <Button text={'Read More'}></Button></div>
                </div>
            </div>
        </div>
    );
};

export default Featured;