import { useContext } from "react";
import Button from "./Button";
import { CartContext } from "../../context/CartContext";

const Card = ({ item }) => {
    const {addToCart} = useContext(CartContext)
    const { name, image, recipe, price } = item;

    const HandleAddToCart = food =>{
        addToCart(food);
    }
    return (
        <div className="card bg-[#F3F3F3] max-w-96 shadow-sm transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
            <figure className="relative">
                <img
                    src={image}
                    alt="Shoes" className="w-full " />
                    <p className="absolute top-2 right-8 bg-black text-white  px-4">${price}</p>
            </figure>
            <div className="card-body ">
                <h2 className="card-title mx-auto">{name}</h2>
                <p>{recipe}</p>
                <div className="card-actions mx-auto justify-end">
                    <Button onClick={() => HandleAddToCart(item)}
                     hover="hover:bg-black hover:border-[#BB8506] hover:text-[#BB8506]" text={'add to cart'}></Button>
                </div>
            </div>
        </div>
    );
};

export default Card;