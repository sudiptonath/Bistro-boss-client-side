import axios from "axios";
import { useEffect, useState } from "react";
import Card from "../../reusableComponents/Card";
const tabs = ["SALAD", "PIZZA", "SOUP", "DESSERT", "DRINKS"];



const MenuTabs = () => {
    const [foods, setFoods] = useState([]);
    useEffect(() => {
        axios.get('menu.json')
            .then(res => setFoods(res.data))
    }, [])

    const [activeTab, setActiveTab] = useState("SALAD");

    const filteredFoods = foods.filter(
        (item) => item.category.toUpperCase() === activeTab
    );

    return (
        <div className="max-w-[1320px] mx-auto px-4">

            {/* Tabs */}
            <div className="flex justify-center gap-8 mb-10">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={` text-xl font-semibold
              ${activeTab === tab
                                ? "border-b-2 border-[#BB8506] text-[#BB8506]"
                                : " "}
            `}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-5 mx-auto">
                {filteredFoods.map((item) => 
                <Card key={item._id} item={item}></Card>
                )}
            </div>
        </div>
    );
};

export default MenuTabs;
