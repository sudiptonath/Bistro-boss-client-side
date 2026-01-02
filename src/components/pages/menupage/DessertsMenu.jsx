import { useEffect, useState } from 'react';
import img from '../../../assets/home/chef-service.jpg'
import SectionCover from '../../reusableComponents/SectionCover';
import axios from 'axios';
import MenuItem from '../../reusableComponents/MenuItem';
import Button from '../../reusableComponents/Button';

const DessertsMenu = () => {
    const [menu, setMenu] = useState([]);
    useEffect(() => {
        axios.get('menu.json')
            .then(res => setMenu(res.data.filter(item => item.category === 'dessert').slice(0, 6)))
    }, [])
    return (
        <div className='mb-20'>
            <div className='mb-10'>
                <SectionCover img={img} title={'desserts'} subTittle={'Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.'} ></SectionCover>
            </div>
            <div className='max-w-[1320px] mx-auto'>
                <div className="grid md:grid-cols-2 gap-6">
                    {
                        menu.map((item, idx) =>
                            <MenuItem item={item} key={idx}>
                            </MenuItem>
                        )
                    }
                </div>
                <Button hover="hover:bg-black hover:border-[#BB8506] hover:text-[#BB8506]" text={'order your favourite food '}></Button>

            </div>

        </div>
    );
};

export default DessertsMenu;