export const HeroBackground = () => {
    return (
        <div className="absolute inset-0 -z-10 overflow-hidden">

            {/* Base */}
            <div className="absolute inset-0 bg-[#09090B]" />

            {/* Top Glow */}
            <div className="absolute left-1/2 top-0 h-137.5 w-137.5 -translate-x-1/2 rounded-full bg-indigo-500/15 blur-[140px]" />

            {/* Bottom Glow */}
            <div className="absolute bottom-0 right-0 h-112.5 w-112.5 rounded-full bg-cyan-500/10 blur-[150px]" />

            {/* Grid */}
            <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                    backgroundImage: `
          linear-gradient(to right, white 1px, transparent 1px),
          linear-gradient(to bottom, white 1px, transparent 1px)
        `,
                    backgroundSize: "60px 60px",
                }}
            />

        </div>
    );
};