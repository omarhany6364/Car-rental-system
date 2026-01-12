function Header() {
  return (
    <header className="bg-gray-200 px-4 py-10">
      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-8">

        {/* Text Section */}
        <div className="flex flex-col text-center md:text-left md:w-1/2">
          <h1 className="md:ml-20 font-extrabold text-3xl md:text-4xl">
            Rent the most luxurious cars with us
          </h1>

          <p className="md:ml-20 mt-6 text-gray-700 font-bold">
            We offer all types of cars luxury cars, regular cars, and powerful cars.
            If you want a car that takes you from point A to point B we have it.
            If you want luxury cars, we have a collection of the most luxurious vehicles.
            If you want a very powerful car, we have all American sports and luxury cars.
          </p>
          
        </div>

        {/* Image Section */}
        <div className="md:w-1/2 flex justify-center">
          <img
            className="w-full max-w-lg md:max-w-xl lg:max-w-2xl"
            src="https://www.gmccanada.ca/content/dam/gmc/na/ca/en/index/crossovers-suvs/2025-yukon1/overview/2025-yukon-denali-ultimate-titanium-rush-779x394.png?imwidth=1200"
            alt="Car"
          />
        </div>

      </div>
    </header>
  );
}

export default Header;
