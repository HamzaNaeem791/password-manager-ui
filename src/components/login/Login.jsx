import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="min-h-screen flex bg-[#0A1559] text-white relative">
      {/* Logo + Title (top-left corner of page) */}
      <div className="absolute top-5 left-12 flex items-center space-x-3 z-20">
        <img src="/logo.png" alt="Logo" className="w-20 h-20 object-contain" />
        <h1 className="text-2xl font-bold">Password Manager</h1>
      </div>

    {/* Left Section */}
<div className="hidden md:flex w-1/2 flex-col justify-start items-center relative bg-[#0A1559]">
  {/* Paragraph (pushed higher) */}
  <div className="relative z-10 px-8 text-center mt-32">
    <p className="text-lg leading-relaxed font-medium">
      Login to your account with seed.  
      We do the heavy <br/> lifting in a no-nonsense, ad-free, tracker-free,  
      and <br/>cloud-free manner.
      <span className="font-semibold">Free and open source.</span>
    </p>
  </div>

  {/* Lock at bottom */}
  <img
    src="loginlock.png"
    alt="lock"
    className="absolute bottom-5 w-56  h-70 opacity-90"
  />
</div>

      {/* Right Section with curve + shield */}
      <div className="flex w-full md:w-1/2 flex-col items-center relative overflow-hidden bg-[#101E71] rounded-l-[6rem] py-0 px-10">
        {/* Medium shield at top (centered) */}
        <img
          src="/loginmainlogo.svg"
          alt="shield"
          className="w-50 h-50 mt-0 mb-6"
        />

        {/* Login content */}
        <div className="relative z-10 w-full flex flex-col items-center">
          <div className="text-center mb-10 mt-4">
            <h1 className="text-4xl font-bold">Log In</h1>
          </div>

          <form className="w-full flex flex-col items-center">
            <label className="block w-11/12 text-sm mb-2 font-medium text-left">
              Key Seed
            </label>
            <input
              type="text"
              placeholder="Enter your key seed..."
              className="w-11/12 px-5 py-4 rounded-lg border border-blue-300 bg-[#0A1559] text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-700"
              required
            />

            {/* Centered button below input */}
            <button
              type="submit"
              className="w-1/3 mt-6 bg-gradient-to-r from-purple-500 to-indigo-500 text-gray-300 py-3 rounded-lg font-semibold hover:bg-purple-800 transition mx-auto"
            >
              Next
            </button>
          </form>

          <p className="mt-8 text-sm text-center">
            Don’t you have any account?{" "}
            <Link
              to="/signup"
              className="text-purple-800 font-semibold hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
