import { Link } from "react-router-dom";
import Header from "./Header";

function Search() {
  return (
    <>
      <Header />

      <div className="flex justify-center mt-16">
        <div className="flex gap-3 flex-wrap justify-center">

          <input
            type="text"
            placeholder="Country"
            className="border-2 border-gray-700 px-3 py-2 rounded-lg"
          />

          <input
            type="text"
            placeholder="City"
            className="border-2 border-gray-700 px-3 py-2 rounded-lg"
          />

          <input
            type="date"
            className="border-2 border-gray-700 px-3 py-2 rounded-lg"
          />

          <input
            type="date"
            className="border-2 border-gray-700 px-3 py-2 rounded-lg"
          />

          <Link to="/cars"   className=" py-2 transition-all bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700">Search </Link>
           
         
          
         
          

        </div>
      </div>
    </>
  );
}

export default Search;

