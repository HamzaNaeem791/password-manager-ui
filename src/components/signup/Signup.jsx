import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <div className="min-h-screen bg-[#0c1b48] flex flex-col md:flex-row text-white">
      
      {/* Left Section */}
      <div className="flex flex-col justify-center px-12 py-12 w-full md:w-1/2 relative">
        {/* Logo and Heading */}
        <div className="flex items-center gap-3 mb-6">
          <img src="logo.png" alt="Shield Logo" className="w-20 h-20" />
          <h1 className="text-3xl font-semibold text-white">Password Manager</h1>
        </div>

        <p className="text-lg leading-relaxed text-gray-300 max-w-md">
          Login to your account with seed. We do the heavy lifting in a 
          no-nonsense, ad-free, tracker-free, and cloud-free manner. 
          Free and open source.
        </p>

        {/* Safe Icon (Full Width, Bottom Positioned) */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center">
          <img
            src="/registerLocker.svg"
            alt="Safe Icon"
            className="w-full max-w-lg opacity-80 object-contain"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex w-full md:w-1/2 flex-col items-center justify-center relative overflow-hidden bg-[#101E71] rounded-l-[10rem] px-10 min-h-screen">
        <div className="flex flex-col items-center text-center max-w-md">
          <img src="/registrationlogo.svg" alt="Warning Icon" className="w-45 h-40 mb-12" />

          <h2 className="text-4xl font-bold mb-3">Register Account</h2>
          <p className="text-sm text-gray-200 leading-relaxed mb-8">
            <span className="font-semibold">Important Note:</span> On the next page you will see a series of 16 words. 
            This is your unique and private seed and it is the <span className="font-semibold">ONLY</span> way to 
            recover your wallet in case of loss or manifestation. It is your responsibility to write it down and store 
            it in a safe place outside of the password manager app.
          </p>

          <button className="bg-gradient-to-r from-purple-500 to-indigo-500 px-8 py-2 rounded-xl text-sm font-medium text-white shadow-md hover:opacity-90 transition">
            I understand, show me my seed
          </button>

          <p className="mt-8 text-sm text-gray-400">
            Already have account?{" "}
            <Link
              to="/login"
              className="text-purple-800 font-semibold hover:underline"
            >
              Login Here
            </Link>
          </p>
        </div>
      </div>

    </div>
  );
}
