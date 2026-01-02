import HeaderCover from "../../reusableComponents/HeaderCover";
import img from '../../../assets/menu/banner3.jpg'

const MenuBanner = () => {
    return (
        <div className="-mt-16">
            <HeaderCover img={img} title={'our menu'} subTittle={'would you like to try a dish'}></HeaderCover>
        </div>
    );
};

export default MenuBanner;