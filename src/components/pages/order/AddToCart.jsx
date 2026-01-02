import { useContext } from "react";
import { CartContext } from "../../../context/CartContext";
import Empty from "./Empty";
import CartBtn from "../../reusableComponents/CartBtn";

const AddToCart = () => {
    const { cart,removeFromCart } = useContext(CartContext);
    return (
        <div className="max-w-[1320px] mx-auto my-25 ">
            {
                cart.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {
                        cart.map((item) => {
                            return (
                                <div className="card bg-[#F3F3F3] max-w-96 shadow-sm transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
                                    <figure className="relative">
                                        <img
                                            src={item.image}
                                            alt="Shoes" className="w-full " />
                                        <p className="absolute top-2 right-8 bg-black text-white  px-4">${item.price}</p>
                                    </figure>
                                    <div className="card-body ">
                                        <h2 className="card-title mx-auto">{item.name}</h2>
                                        <p>{item.recipe}</p>
                                        <div className="  justify-end ">
                                            <div className="flex justify-between items-center">
                                                <CartBtn
                                                hover="hover:bg-black hover:border-[#BB8506] hover:text-[#BB8506]" text={'buy now'}></CartBtn>
                                            <CartBtn
                                                onClick={() => removeFromCart(item._id)}
                                                hover="hover:bg-black hover:border-[#BB8506] hover:text-[#BB8506]" text={'Delete'}
                                            ></CartBtn>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div> : <Empty></Empty>
            }

        </div>
    );
};

export default AddToCart;