import axios from "axios";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { Rating } from '@smastrom/react-rating'
import '@smastrom/react-rating/style.css'
import { FaQuoteLeft } from "react-icons/fa6";
import SectionTittle from "../../reusableComponents/SectionTittle";

const Testimonials = () => {
    const [review, setReview] = useState([]);
    useEffect(() => {
        axios.get('reviews.json')
            .then(res => setReview(res.data))
    }, [])

    return (
        <div className="mb-20 max-w-[1320px] mx-auto">
            <SectionTittle subHeading={'---What Our Client Say---'} heading={'testimonials'}></SectionTittle>
            <Swiper navigation={true} modules={[Navigation]} className="mySwiper">

                {
                    review.map((item, idx) =>
                        <SwiperSlide key={idx} className="px-32 text-center flex flex-col space-y-3">
                            <Rating
                            className="mx-auto"
                                style={{ maxWidth: 180 }}
                                value={item.rating}
                                readOnly
                            />
                            <FaQuoteLeft className="mx-auto text-5xl"/>
                            <p>{item.details}</p>
                            <p className="text-[#CD9003] text-xl font-semibold">{item.name}</p>
                        </SwiperSlide>
                    )
                }

            </Swiper>
        </div>
    );
};

export default Testimonials;