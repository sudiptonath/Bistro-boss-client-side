import img from '../../../assets/home/chef-service.jpg'

const Bistro = () => {
    return (
        <div className="h-96 bg-cover bg-center relative max-w-[1320px] mx-auto mt-20"
            style={{ backgroundImage: `url(${img})` }}
        >
            <div className="absolute inset-0 bg-black/50"></div>

            <div className="relative z-10 flex items-center justify-center h-full text-white">
                <div className="bg-white/90 text-black py-10 md:w-3/4 px-4 md:px-20 mx-auto text-center  ">
                    <h2 className="text-3xl font-bold">Bistro Boss</h2>
                    <p className="mt-3">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, libero accusamus laborum deserunt ratione dolor officiis praesentium! Deserunt magni aperiam dolor eius dolore at, nihil iusto ducimus incidunt quibusdam nemo.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Bistro;