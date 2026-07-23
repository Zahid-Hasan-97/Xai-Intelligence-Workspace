export const HeroContent = () => {
    return (
        <div className="flex flex-col items-start justify-center">
            {/* Badge */}
            <div className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 backdrop-blur-sm">
                ✨ AI Intelligence Workspace
            </div>

            {/* Heading */}
            <h1 className="max-w-2xl text-5xl font-bold leading-tight text-white lg:text-7xl">
                Transform
                <br />
                Raw Data Into
                <br />
                Intelligent Decisions
            </h1>

            {/* Description */}
            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
                Turn scattered information into structured insights with intelligent
                workflows, automation, and AI-powered decision making.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
                <button className="rounded-xl bg-white px-6 py-3 font-medium text-black transition hover:scale-105">
                    Get Started
                </button>

                <button className="rounded-xl border border-white/20 px-6 py-3 font-medium text-white transition hover:bg-white/10">
                    View Demo
                </button>
            </div>

            {/* Bottom Text */}
            <p className="mt-8 text-sm text-gray-500">
                Built for modern teams and AI-powered businesses.
            </p>
        </div>
    );
};