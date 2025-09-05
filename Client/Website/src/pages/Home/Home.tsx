import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className=" flex items-center py-9 ">
      <div className="container px-0 sm:max-w-7xl sm:mx-auto sm:px-6  flex flex-col md:flex-row items-center justify-center">
        {/* Left Text */}
     <div className="md:w-1/2 flex flex-col justify-center text-center md:text-left space-y-5">
  <h1 className="text-4xl md:text-5xl font-bold text-blue-800 drop-shadow-sm">
    Quick & Reliable <span className="text-red-600">Ambulance Booking</span>
  </h1>
  <p className="text-gray-700 text-lg">
    Immediate medical assistance anytime, anywhere. Our hospital ensures fast response and professional care.
  </p>



  {/* Buttons */}
<div className="flex justify-center md:justify-start gap-6 mt-2">
  <Link to={"/map"} className="bg-gradient-to-r cursor-pointer from-red-600 to-red-500 text-white text-lg md:text-xl font-bold px-8 py-4 md:px-10 md:py-5 rounded-xl shadow-lg transition-all transform hover:scale-105 hover:from-red-700 hover:to-red-600">
    Book Ambulance
  </Link>
  <button className="bg-gradient-to-r cursor-pointer from-gray-200 to-gray-300 text-gray-800 text-lg md:text-xl font-bold px-8 py-4 md:px-10 md:py-5 rounded-xl shadow-lg transition-all transform hover:scale-105 hover:from-gray-300 hover:to-gray-400">
    Contact Us
  </button>
</div>



  
</div>



        {/* Right Image */}
        <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center ml-60">
          <img
            src="public/images/ambulance.png"
            alt="Hero"
            className=""
          />
        </div>
      </div>
    </section>




  );
};

export default Home;
