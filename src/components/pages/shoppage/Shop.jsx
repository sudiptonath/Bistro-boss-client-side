import bannerImg from '../../../assets/shop/banner2.jpg'
import HeaderCover from '../../reusableComponents/HeaderCover';
import MenuTabs from './MenuTabs';

const Shop = () => {
    return (
        <div className='-mt-16'>
            <HeaderCover img={bannerImg} title={'our shop'} subTittle={'would you like to try a dish?'}></HeaderCover>
            <div className='my-20'>
                <MenuTabs></MenuTabs>
            </div>
        </div>
    );
};

export default Shop;