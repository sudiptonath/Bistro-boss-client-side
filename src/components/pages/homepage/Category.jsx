import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import img1 from "../../../assets/home/slide1.jpg"
import img2 from "../../../assets/home/slide2.jpg"
import img3 from "../../../assets/home/slide3.jpg"
import img4 from "../../../assets/home/slide4.jpg"
import img5 from "../../../assets/home/slide5.jpg"
import SectionTittle from '../../reusableComponents/SectionTittle';

const Category = () => {
    return (
        <div className='max-w-[1320px] mx-auto my-10 text-center '>
            <SectionTittle subHeading={"--From 11:00am to 10:00pm--"} heading={'order online'}></SectionTittle>
            <Swiper
        slidesPerView={4}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        <SwiperSlide className=''>
            <img src={img1} alt="" />
            <h3 className='text-4xl text-white uppercase text-center -mt-16 text-shadow-lg'>salads</h3>
        </SwiperSlide>
        <SwiperSlide>
            <img src={img2} alt="" />
            <h3 className='text-4xl text-white uppercase text-center -mt-16 text-shadow-lg'>pizzas</h3>
        </SwiperSlide>
        <SwiperSlide>
            <img src={img3} alt="" />
            <h3 className='text-4xl text-white uppercase text-center -mt-16 text-shadow-lg'>soups</h3>
        </SwiperSlide>
        <SwiperSlide>
            <img src={img4} alt="" />
            <h3 className='text-4xl text-white uppercase text-center -mt-16 text-shadow-lg'>desserts</h3>
        </SwiperSlide>
        <SwiperSlide>
            <img src={img5} alt="" />
            <h3 className='text-4xl text-white uppercase text-center -mt-10 text-shadow-lg'>salads</h3>
        </SwiperSlide>
        
      </Swiper>
        </div>
    );
};

export default Category;