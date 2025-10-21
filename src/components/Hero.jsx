import heroImg from '../assets/heroImg.png';

function Hero() {
  return (
    <div className="w-full h-auto flex flex-col items-center justify-center text-center px-6 mt-[80px]">
      <h1 className="text-[#163A34] text-5xl mb-4 text-[#163A34] font-nunito font-semibold">
        <span className="relative">
          <span className="relative z-10">Healthy</span>
          <span className="absolute left-0 bottom-1 w-full h-[14px] bg-[#FDD8C2] -z-0 rounded-sm"></span>
        </span>{" "}
        meals, zero fuss
      </h1>
      <p className="text-[#163A34]/80 text-lg max-w-xl leading-relaxed">
        Discover eight quick, whole-food recipes that you can cook tonight<br />
        —no processed junk, no guesswork.
      </p>

      <button className="mt-8 bg-[#163A34] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#1b4b42] transition">
        Start exploring
      </button>
    <div className="relative flex justify-center mt-[80px]">
  <div className="relative bg-white rounded-3xl p-3 shadow-sm max-w-[1100px] mx-auto overflow-hidden">
    <img
      src={heroImg}
      alt="hero-img"
      className="rounded-2xl w-full h-auto object-cover"
    />
  </div>
</div>
      
    </div>
  );
}

export default Hero;
