
const CartBtn = ({ text, hover = "hover:bg-black hover:text-white hover:border-b-" , onClick}) => {
    return (
       <div className="mt-6 flex justify-center">
      <button onClick={onClick}
        className={`
          border-b-2 rounded-xl px-4 py-2 uppercase text-lg
          transition-all duration-300 ease-in-out
          transform
          hover:scale-105 hover:shadow-lg
          cursor-pointer
          ${hover}
        `}
      >
        {text}
      </button>
    </div>
    );
};

export default CartBtn;