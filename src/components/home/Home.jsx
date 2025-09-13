import './Home.css';
import Feature from './Feature';
import Bottom from './Bottom';
export default function Home() {
  return (
    <div className="bg-[#0C0F3C] text-white">
 <section className="hero-section flex flex-col lg:flex-row justify-between items-start px-8 lg:px-20 text-white font-sans">
      {/* LEFT CONTENT */}
      <div className="relative z-10 max-w-xl space-y-6 pt-32">
        <button className="px-5 py-2 text-sm tracking-wide border border-white/40 rounded-full hover:bg-white/10 transition">
          Cross-platform Password Manager
        </button>

        <h3 className="text-4xl lg:text-6xl font-extrabold leading-tight">
          Secure Your Systems <br /> with the Ultimate <br /> Password Manager
        </h3>

        <p className="text-gray-300 leading-relaxed max-w-lg">
          Let us store your passwords and auto-fill them into your favorite
          apps, so you can forget all about them. We do the heavy lifting in a
          no-nonsense, ad-free, tracker-free, and cloud-free manner. Free and
          open source.
        </p>

        <button className="px-7 py-3 bg-white text-[#0C0F3C] font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition">
          Get Started
        </button>
      </div>

      {/* RIGHT BLOCK */}
      <div className="relative z-10 w-full lg:w-1/2 h-[520px] lg:h-full ml-0 lg:ml-8 rounded-2xl overflow-hidden" />
    </section>
    <Feature/>
    <Bottom/>
</div>
  );
}
