import HeaderCover from "../../reusableComponents/HeaderCover";
import img from '../../../assets/contact/banner.jpg'

const ContactBanner = () => {
    return (
        <div className="-mt-16 mb-20">
            <HeaderCover img={img} title={'contact us'} subTittle={'would you like to try a dish?'}></HeaderCover>
        </div>
    );
};

export default ContactBanner;