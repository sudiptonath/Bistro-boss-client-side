import DessertsMenu from "./DessertsMenu";
import MenuBanner from "./MenuBanner";
import Offer from "./Offer";
import PizzaMenu from "./PizzaMenu";
import SaladsMenu from "./SaladsMenu";
import SoupsMenu from "./SoupsMenu";

const Menu = () => {
    return (
        <div>
            <MenuBanner></MenuBanner>
            <Offer></Offer>
            <DessertsMenu></DessertsMenu>
            <PizzaMenu></PizzaMenu>
            <SaladsMenu></SaladsMenu>
            <SoupsMenu></SoupsMenu>
        </div>
    );
};

export default Menu;