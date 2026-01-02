import "@fontsource/cinzel"; 

const SectionCover = ({ img, title, subTittle }) => {
    return (
        <div className="h-[700px] bg-cover bg-center mt-20 flex justify-center items-center "
            style={{ backgroundImage: `url(${img})`}}
        >
            <div className=" z-5 bg-black/50  text-white  py-10 md:w-3/4 px-4 md:px-20 mx-auto text-center h-[350px] my-auto flex flex-col space-y-5 justify-center items-center ">
                <h2 className="text-4xl font-bold uppercase" style={{fontFamily:'Cinzel'}}>{title}</h2>
                <p className=" font-semibold ">{subTittle}
                </p>
            </div>
        </div>
    );
};

export default SectionCover;