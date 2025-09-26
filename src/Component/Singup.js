import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { formValidation } from "../utils/validation";
const Singup = () => {

  const navigate = useNavigate();

  const [errorMessage, setErrorMessage] = useState()
  const email = useRef()
  const isSignin = () => {
    const data = email?.current?.value
    console.log("data fomr signup", data);

    if (data.endsWith("@gmail.com")) {

      const massages = formValidation(data)
      setErrorMessage(massages)
      if (!massages) return
      navigate("/login");
    } else {
      alert("❌ Invalid Email");
    }
  };

  return (
    <div className="relative h-screen w-full flex items-center justify-center text-center">
      {/* Background with dark overlay */}
      <div className="absolute inset-0">
        <img
          alt="bg-image"
          src="https://assets.nflxext.com/ffe/siteui/vlv3/0b0dad79-ad4d-42b7-b779-8518da389976/web/IN-en-20250908-TRIFECTA-perspective_0647b106-80e1-4d25-9649-63099752b49a_large.jpg"
          className="h-full w-full object-cover"
        />

      </div>



      <div className="relative z-10 max-w-2xl px-6 sm:px-12">

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Unlimited movies, <br /> TV shows and more
        </h1>
        <p className="text-lg sm:text-xl text-gray-200 mb-6">
          Starts at <span className="font-semibold">₹149</span>. Cancel at any time. <br />
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <input
            type="email"
            ref={email}

            placeholder="Enter your email"

            className="px-4 py-3 w-full sm:w-80 rounded-md border border-gray-400 bg-black/60 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
          /> {errorMessage && <span>{errorMessage.email}</span>}
          <button
            onClick={isSignin}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md transition duration-300 w-full sm:w-auto"
          >
            Get Started →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Singup;
