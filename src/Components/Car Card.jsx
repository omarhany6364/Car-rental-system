
function CarCard() {
    return (
        <section className="flex flex-wrap gap-10 justify-around">

            <div className="bg-gray-100 rounded-lg transform hover:scale-105 transition-all" >
                <img className="rounded-lg" src="https://www.hyundaicanada.com/-/media/hyundai/showroom/2024/elantra/exterior_gallery/expanded/desktop_xl/img_001.jpg" width={380} alt="" />

                <div className=" text-center p-3">
                    <h1 className="font-bold">Hyundai Elantra 2025</h1>
                    <p className="font-bold text-gray-700 mt-2 mb-3 " >CN7</p>
                </div>
                <div className="flex justify-between text-gray-700 font-bold p-3">
                    <p    className="bg-sky-500 p-2 rounded-full hover:bg-sky-600 transition-all">Benzine</p>
                    <span className="bg-sky-500 p-2 rounded-full hover:bg-sky-600 transition-all">Automatic</span>
                    <p    className="bg-sky-500 p-2 rounded-full hover:bg-sky-600 transition-all">Sedan Car</p>
                </div>


            </div>

            <div className="rounded-lg bg-gray-100 transform hover:scale-105 transition-all">
                <img className="rounded-lg " src="https://www.carz.com.my/_next/image?url=https%3A%2F%2Fstatic-content-live.caricarz.com%2Fmedia_library%2Fnewcar%2F93%2F14144118%2Fconversions%2F93_1733371298-full-image.png&w=3840&q=75" width={380} alt="" />
                <div className="rounded-lg text-center">
                    <h1 className="font-bold" >TOYOTA Camry 2025 </h1>
                    <p className="font-bold text-gray-700 mt-2 mb-3">Camry</p>
                </div>

                     <div className="flex justify-between text-gray-700 font-bold p-3">
                    <p    className="bg-sky-500 p-2 rounded-full hover:bg-sky-600 transition-all">Benzine</p>
                    <span className="bg-sky-500 p-2 rounded-full hover:bg-sky-600 transition-all">Automatic</span>
                    <p    className="bg-sky-500 p-2 rounded-full hover:bg-sky-600 transition-all">Sedan Car</p>
                   </div>
            </div>

            <div className="rounded-lg bg-gray-100 transform hover:scale-105 transition-all">
                <img className="rounded-lg" src="https://images.hgmsites.net/lrg/2024-tesla-model-x-awd-angular-front-exterior-view_100920403_l.webp" width={350} alt="" />
                <div className="text-center rounded-2xl ">
                    <h1 className="font-bold mt-2 mb-3">Tesla model X</h1>
                    <p className="font-bold text-gray-700">Model X</p>
                </div>
                <div className=" flex justify-between text-gray-700 font-bold p-3">
                    <p    className="bg-sky-500 p-2 rounded-full hover:bg-sky-600 transition-all">Electric</p>
                    <span className="bg-sky-500 p-2 rounded-full hover:bg-sky-600 transition-all">Automatic</span>
                    <p    className="bg-sky-500 p-2 rounded-full hover:bg-sky-600 transition-all">SUV</p>
                </div>
            </div>


        </section>
    )
}
export default CarCard;