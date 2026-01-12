
function Card(){

    return(
        <>
       
    <h1 className="font-extrabold text-2xl ml-8 mt-8 mb-5" >Explore our Brands</h1>
        <section className="flex  justify-around flex-wrap gap-5 mb-20 ">
            <div className="bg-black w-70 ml-5 rounded-lg  transform hover:scale-105 transition-all">
                <img className="m-auto" src="https://images.seeklogo.com/logo-png/25/2/gmc-logo-png_seeklogo-252337.png" width={150} alt="" />
                <p className="text-center text-white font-bold text-2xl">GMC</p>
            </div>
            <div className="bg-black w-70 ml-5 rounded-lg  transform hover:scale-105 transition-all">
             <img className="m-auto rounded-lg" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrp2qBtBljCOeO1o6hfsxT18RnGr0UwTaCjw&s" width={250} alt="" />
             <h1 className="font-bold text-white text-center text-2xl">Cadillac</h1>
            </div>
            <div className="bg-black w-70 mt-3 ml-3.5 rounded-lg  transform hover:scale-105 transition-all">
                <img className=" m-auto rounded-lg" src="https://i.pinimg.com/736x/fe/94/7a/fe947affe7e0d57bacc3559b67425e0f.jpg" width={180} alt="" />
                <h1 className=" font-bold text-2xl text-center text-white mt-5" >DODGE</h1>
            </div>
            <div className="bg-black p-3 w-70 mt-3 rounded-lg  transform hover:scale-105 transition-all">
                <img className="mt-12" src="https://vectorseek.com/wp-content/uploads/2023/11/Jeep-Red-Logo-Vector.svg-.png" width={250} alt="" />
                <h1 className="font-bold text-white text-2xl text-center mt-5" >Jeep</h1>
            </div>
            
            <div className="bg-black w-70  rounded-lg transform hover:scale-105 transition-all ">
                <img className=" m-auto rounded-lg p-2 mt-5" src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/1200px-Mercedes-Logo.svg.png" width={180} alt="" />
                <h1 className="text-white font-bold text-2xl text-center">Mercedes Benz</h1>
            </div>

            <div className="bg-black w-70 rounded-lg transform hover:scale-105 transition-all">
                <img className="rounded-lg" src="https://static.vecteezy.com/system/resources/previews/020/499/812/non_2x/hyundai-logo-brand-symbol-with-name-white-design-south-korean-car-automobile-illustration-with-black-background-free-vector.jpg" alt="" />
                <h1 className="font-bold text-white text-2xl text-center" >Hyundai</h1>
            </div>

            <div className="bg-black w-70 rounded-lg transform hover:scale-105 transition-all">
                <img className="rounded-lg" src="https://static.vecteezy.com/system/resources/previews/020/927/075/non_2x/toyota-brand-logo-car-symbol-white-design-japan-automobile-illustration-with-black-background-free-vector.jpg" alt="" />
                <h1 className="font-bold text-white text-2xl text-center">TOYOTA</h1>
            </div>

            <div className="bg-black w-70 rounded-lg transform hover:scale-105 transition-all">
                <img className="rounded-lg" src="https://static.vecteezy.com/system/resources/previews/020/336/735/non_2x/tesla-logo-tesla-icon-transparent-png-free-vector.jpg" alt="" />
                <h1 className="font-bold">Tesla</h1>
            </div>
        </section>
        <div>
            <p className="font-bold text-2xl text-gray-700 ml-5 mb-3">Popular cars</p>
        </div>
             </>
    )
} 
export default Card;
