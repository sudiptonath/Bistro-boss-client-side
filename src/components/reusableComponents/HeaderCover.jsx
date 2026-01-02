import "@fontsource/cinzel"; 

const HeaderCover = ({ img, title, subTittle }) => {
    return (
        <div className="h-[800px] bg-cover bg-center mt-20 flex justify-center items-center tracking-[0.4em]"
            style={{ backgroundImage: `url(${img})`, fontFamily: "Cinzel"}}
        >

            {/* <div className="absolute inset-0 bg-black/50"></div> */}
            {/* <div className="relative z-10 flex items-center justify-center h-full text-white"> */}
                <div className=" z-10 bg-black/50  text-white  py-10 md:w-3/4 px-4 md:px-20 mx-auto text-center h-[450px] my-auto flex flex-col space-y-5 justify-center items-center ">
                    <h2 className="text-7xl font-bold uppercase">{title}</h2>
                    <p className="text-xl font-semibold uppercase">{subTittle}
                    </p>
                </div>
            {/* </div> */}
        </div>
    );
};

export default HeaderCover;