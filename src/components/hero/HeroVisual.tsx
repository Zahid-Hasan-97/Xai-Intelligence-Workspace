export const HeroVisual = () => {
  return (
    <div className="flex h-full items-center justify-center">

      <div className="relative flex h-125 w-125 items-center justify-center">

        {/* Center Circle */}
        <div className="h-28 w-28 rounded-full border border-indigo-300 bg-indigo-100"></div>

        {/* Top */}
        <div className="absolute top-10 h-16 w-16 rounded-full border border-zinc-300 bg-white shadow-md"></div>

        {/* Bottom */}
        <div className="absolute bottom-10 h-16 w-16 rounded-full border border-zinc-300 bg-white shadow-md"></div>

        {/* Left */}
        <div className="absolute left-10 h-16 w-16 rounded-full border border-zinc-300 bg-white shadow-md"></div>

        {/* Right */}
        <div className="absolute right-10 h-16 w-16 rounded-full border border-zinc-300 bg-white shadow-md"></div>

      </div>

    </div>
  );
};