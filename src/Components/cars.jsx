import { faUser, faSuitcase, faSuitcaseRolling } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Header from "./Header"
export default function Cars() {
  return (
    <>
  <Header/>

      {/* This for control place of the card */}
      <section className="flex justify-center mt-10 px-4">

        {/* Container */}
        <div className="w-full max-w-5xl">

          {/* Card */}
          <div className="flex flex-col md:flex-row gap-6 bg-white p-4 sm:p-6 rounded-lg  border border-[#E5E7EB]">

            {/* Image */}
            <div className="w-full md:w-1/3 overflow-hidden rounded-md">
              <img
                src="https://imagecdnsa.zigwheels.ae/large/gallery/color/15/2321/hyundai-elantra-color-368512.jpg"
                alt="HYUNDAI ELANTRA"
                className=" w-full m-auto h-auto  sm:h-86 md:h-40 object-cover"
              />
            </div>

            {/* Main Text */}
            <div className="flex flex-col gap-3 text-center md:text-left md:w-1/2">
              <h1 className="font-bold text-xl sm:text-2xl">
                HYUNDAI ELANTRA
              </h1>

              <div className="text-gray-700 space-y-2">
                <p className="text-base sm:text-lg mr-8">
                  <FontAwesomeIcon className="text-black ml-3" icon={faUser} />
                  5 seats
                </p>

                <p className="text-base sm:text-lg ml-0">
                  <FontAwesomeIcon className="text-black ml-3" icon={faSuitcase} />
                  1 Large bag
                </p>

                <p className="text-base sm:text-lg">
                  <FontAwesomeIcon className="text-black ml-3" icon={faSuitcaseRolling} />
                  1 Small bag
                </p>
              </div>
            </div>

            {/* Price & Button */}
            <div className=" flex flex-col items-center md:items-end justify-center md:w-1/3 ">
              <p className="text-gray-600">Price for 30 Days:</p>
              <h1 className="font-bold text-3xl my-2">$150</h1>

              <button className="mt-3 bg-blue-600 text-white hover:bg-blue-700 transition px-6  py-2 rounded-lg cursor-pointer">View details </button>


            </div>

          </div>


          {/*---------------------Second Card-------------------------*/}
          <div className="mt-10 bg-white border border-[#E5E7EB] rounded-lg p-4 sm:p-6">

            {/*------------- Card Container2------------------ */}
            <div className="flex flex-col md:flex-row gap-6 items-center">

              {/* Image */}
              <div className="w-full md:w-1/3 overflow-hidden rounded-md">
                <img
                  className="w-full  h-auto md:h-48 object-cover"
                  src="https://www.instacar.gr/cdn-cgi/image/format=webp,metadata=none,width=1208,height=720,fit=pad,background=transparent/https%3A%2F%2Fd10ax2wcinhk08.cloudfront.net%2Fimages%2F8abf38a6-97fa-4641-ae75-ed12ddb33f6b_mercedes-g-class-amg-g63-2022.png"
                  alt="Mercedes G-Class"
                />
              </div>

              {/* Main Text */}
              <div className="flex flex-col text-center md:text-left md:w-1/2">
                <h1 className="mr-5 font-bold text-xl sm:text-2xl mb-5">
                  Mercedes G-Class
                </h1>

                <div className="text-gray-700 space-y-2">
                  <p className="text-base sm:text-lg mr-8">
                    <FontAwesomeIcon className="text-black ml-3" icon={faUser} />
                    5 seats
                  </p>

                  <p className="text-base sm:text-lg">
                    <FontAwesomeIcon className="text-black ml-3" icon={faSuitcase} />
                    2 Large bag
                  </p>

                  <p className="text-base sm:text-lg">
                    <FontAwesomeIcon className="text-black ml-3" icon={faSuitcaseRolling} />
                    2 Small bag
                  </p>
                </div>
              </div>

              {/*----------Price and button--------- */}
              <div className=" flex flex-col items-center md:items-end md:w-1/6  justify-center">
                <p className="text-gray-600 ml-4">Price for 30 Days: </p>
                <h1 className="font-bold text-3xl my-3">$350</h1>

                <button className="bg-blue-600 mt-3 text-white p-2 rounded-lg px-6 transition-all hover:bg-blue-700 cursor-pointer  ">View details</button>

              </div>
            </div>


          </div>
          {/*----------Card Container3---------- */}

          <div className="flex flex-col border border-[#E5E7EB] mt-10 p-4 rounded-lg">

            <div className="flex flex-col md:flex-row gap-4 items-center">
              {/**Image */}
              <div className="w-full  p-3 md:w-1/3 overflow-hidden rounded-md">
                <img className="w-full h-auto md:h-60 object-cover" src="https://m.atcdn.co.uk/vms/media/036b3cdb19fd4825856f8d9fc719526e.jpg" alt="Jeep Grand cherokee" />
              </div>

              <div className="flex flex-col text-center md:text-left md:w-1/2">
                <h1 className="font-bold mb-10 text-xl sm:text-2xl md:w-1/2 text-center md:text-left">Jeep Grand cherokee</h1>

                <div className="text-gray-700 space-y-2 ">
                  <p className="text-base sm:text-lg mr-8">
                    <FontAwesomeIcon className="text-black ml-3" icon={faUser} />
                    5 seats
                  </p>

                  <p className="text-base sm:text-lg">
                    <FontAwesomeIcon className="text-black ml-3" icon={faSuitcase} />
                    2 Large bag
                  </p>

                  <p className="text-base sm:text-lg">
                    <FontAwesomeIcon className="text-black ml-3" icon={faSuitcaseRolling} />
                    2 Small bag
                  </p>
                </div>
              </div>



              {/*-------------Price and button-------------------- */}
              <div className="flex flex-col items-center md:items-end  md:w-1/6">
                <p className="text-gray-600">Price for 30 Days:</p>
                <h1 className="font-bold text-3xl my-3">$260</h1>
                <button className="bg-blue-600 mt-3 text-white p-2 rounded-lg px-6 transition-all hover:bg-blue-700 cursor-pointer  ">View details</button>

              </div>



            </div>
          </div>
          {/*------------Card countainer4---------------- */}
          <div className="border border-[#E5E7EB] mt-10 rounded-lg p-4">
            <div className="flex flex-col items-center  md:flex-row gap-4 ">
              <div className="w-full md:w-1/3">
                <img className="w-full h-auto" src="https://iol-prod.appspot.com/image/a3b192d4747d0a523fa83a4c889e252af4294c80/1000" alt="TOYOTA Land Cruiser" />
              </div>

              {/**-------Main Text & icons---------------- */}

              <div className="w-full text-center  md:text-left md:w-1/2" >
                
                <h1 className=" font-bold sm:text-xl md:w-1/2  text-center text-xl mb-5">TOYOTA Land Cruiser</h1>
                
              
                {/*-----------------------For icons--------------------------------- */}
                <div className="text-gray-700 space-y-2 ">
                  <p className="text-base sm:text-lg mr-8">
                    <FontAwesomeIcon className="text-black ml-3" icon={faUser} />
                    7 seats
                  </p>

                  <p className="  text-base sm:text-lg">
                    <FontAwesomeIcon className="text-black ml-3" icon={faSuitcase} />
                    5 Large bag
                  </p>

                  <p className="text-base sm:text-lg">
                    <FontAwesomeIcon className="text-black ml-3" icon={faSuitcaseRolling} />
                    3 Small bag
                  </p>
                </div>
                {/*----------------------------------------------------------------- */}


              </div>
          {/**----------------for Price & button---------------------------- */}
             <div className="flex flex-col items-center mt-5 md:items-end md:w-1/6">
                <p className="text-gray-600">Price for 30 Days:</p>
                <h1 className="font-bold text-3xl my-3">$600</h1>
                <button className="bg-blue-600 text-white p-2 rounded-lg px-6 cursor-pointer transition-all hover:bg-blue-700">View details</button>
              </div>
            </div>

            </div>
        </div>
      </section>
    </>
  );
}
