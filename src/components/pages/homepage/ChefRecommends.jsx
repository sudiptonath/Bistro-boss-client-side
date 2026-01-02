import axios from "axios";
import { useEffect, useState } from "react";
import Card from "../../reusableComponents/Card";
import SectionTittle from "../../reusableComponents/SectionTittle";

const ChefRecommends = () => {
    const [menu, setMenu] = useState([]);
    useEffect(() => {
        axios.get('menu.json')
        .then(res => setMenu(res.data.filter(item => item.category === 'salad').slice(0,3)))
    },[])
    console.log(menu);
    return (
        <div className="max-w-[1320px] mx-auto mb-20">
            <SectionTittle subHeading={'---Should Try---'} heading={'CHEF RECOMMENDS'}></SectionTittle>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                    menu.map((item, idx) => 
                    <Card item={item} key={idx}></Card>
                    )
                }
            </div>
            
        </div>
    );
};

export default ChefRecommends;