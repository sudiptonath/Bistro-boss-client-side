import HeaderCover from "../../reusableComponents/HeaderCover";
import img from '../../../assets/dashboard/image-5.jpg'
const Dashboard = () => {
    return (
        <div className="-mt-16 ">
            <HeaderCover title={'dashboard'} subTittle={'would you like to try a dish?'} img={img}></HeaderCover>
        </div>
    );
};

export default Dashboard;