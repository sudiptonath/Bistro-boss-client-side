import axios from "axios";
import { useEffect, useState } from "react";
import SectionTittle from "../../reusableComponents/SectionTittle";
import MenuItem from "../../reusableComponents/MenuItem";
import Button from "../../reusableComponents/Button";

const Offer = () => {
    const [menu, setMenu] = useState([]);
    useEffect(() => {
        axios.get('menu.json')
            .then(res => setMenu(res.data.filter(item => item.category === 'offered')))
    }, [])
    return (
        <div className="max-w-[1320px] mx-auto my-20">
            <SectionTittle subHeading={"---Don't miss---"} heading={"today's offer"}>

            </SectionTittle>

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
    );
};

export default Offer;