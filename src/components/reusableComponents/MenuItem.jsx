
const MenuItem = ({item}) => {
    const {name, recipe, image, price} = item;
    return (
        <div className="flex flex-row space-x-4">
            <img style={{borderRadius: '0 200px 200px 200px'}} className="w-30" src={image} alt="" />
            <div>
                <h2 className="text-xl uppercase">{name} -----------</h2>
                <p>{recipe}</p>
            </div>
            <p className="text-[#BB8506]">${price}</p>
        </div>
    );
};

export default MenuItem;