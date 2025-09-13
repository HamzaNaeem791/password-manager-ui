import React from "react";
import {
  User,
  KeyRound,
  Globe,
  Lock,
  Copy,
} from "lucide-react";

export default function Bottom() {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#0C0F3C] overflow-hidden">
      {/* Purple Gradient Glow */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-purple-400/60 to-purple-800/30 blur-[150px]" />

      <div className="relative z-10 max-w-7xl w-full grid md:grid-cols-2 gap-8 px-6 md:px-12">
        {/* LEFT TEXT */}
        <div className="flex flex-col justify-center space-y-6">
          <button className="px-5 py-2 rounded-md border border-purple-500 text-purple-300 text-sm w-fit hover:bg-purple-600 hover:text-white transition">
            Try our Additional Solution
          </button>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-white">
            Password without <br /> saving password
          </h1>
          <p className="text-gray-300 leading-relaxed text-lg max-w-md">
            Let us store your passwords and auto-fill them into your favorite apps,
            so you can forget all about them. We do the heavy lifting in a
            no-nonsense, ad-free, tracker-free, and cloud-free manner. Free and
            open source.
          </p>
        </div>

        {/* RIGHT FORM CARD */}
        <div className="bg-[#182782] rounded-2xl shadow-2xl p-8 w-full max-w-md mx-auto">
          <form className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="text-sm text-gray-300 block mb-2 flex items-center gap-2">
                <User className="w-4 h-4" /> Your Full Name
              </label>
              <input
                type="text"
                placeholder="Name"
                className="w-full px-4 py-3 rounded-md bg-[#0E1040] text-white border border-transparent focus:border-purple-500 outline-none"
              />
            </div>

            {/* Secret Key */}
            <div>
              <label className="text-sm text-gray-300 block mb-2 flex items-center gap-2">
                <KeyRound className="w-4 h-4" /> Your Spectre Secret
              </label>
              <input
                type="text"
                placeholder="Secret Key"
                className="w-full px-4 py-3 rounded-md bg-[#0E1040] text-white border border-transparent focus:border-purple-500 outline-none"
              />
            </div>

            {/* Site Domain */}
            <div>
              <label className="text-sm text-gray-300 block mb-2 flex items-center gap-2">
                <Globe className="w-4 h-4" /> Site Domain
              </label>
              <input
                type="text"
                placeholder="https://example.com"
                className="w-full px-4 py-3 rounded-md bg-[#0E1040] text-white border border-transparent focus:border-purple-500 outline-none"
              />
            </div>

            {/* Site Password */}
            <div>
              <label className="text-sm text-gray-300 block mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4" /> Site Password
              </label>
              <div className="flex items-center bg-[#0E1040] rounded-md">
                <input
                  type="password"
                  placeholder="Generated Password"
                  className="w-full px-4 py-3 bg-transparent text-white outline-none"
                />
                <button
                  type="button"
                  className="p-3 text-purple-400 hover:text-white transition"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
          <p className="text-xs text-gray-400 mt-6 text-center">
            The information never leaves this page
          </p>
        </div>
      </div>
    </div>
  );
}
