
const SectionTittle = ({heading, subHeading}) => {
    return (
        <div>
            <div className='mb-10 text-center'>
                <p className="text-[#D99904] mb-1">{subHeading}</p>
                <hr  className='md:w-96 mx-auto border border-gray-300 '/>
            <h2 className='text-4xl font-bold uppercase my-3'>{heading}</h2>
            <hr className='w-96 mx-auto border border-gray-300 '/>
            </div>
        </div>
    );
};

export default SectionTittle;