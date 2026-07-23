export const HeroContent = () => {
    return (
        <div className="flex flex-col justify-center">

            {/* Badge */}
            <div className="mb-6">
                <span className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700">
                    ✦ AI Intelligence Workspace
                </span>
            </div>

            {/* Heading */}
            <h1 className="max-w-3xl text-6xl font-bold leading-tight tracking-tight text-zinc-900">
                Transform Raw Data Into Intelligent Decisions.
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
                Analyze, organize and transform complex data into actionable
                insights using intelligent AI workflows built for modern teams.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex items-center gap-4">

                <button className="rounded-full bg-zinc-900 px-7 py-3 font-medium text-white transition-all duration-300 hover:bg-zinc-800">
                    Get Started
                </button>

                <button className="rounded-full border border-zinc-300 px-7 py-3 font-medium text-zinc-900 transition-all duration-300 hover:bg-zinc-100">
                    Live Demo
                </button>

            </div>

            {/* Small Text */}
            <p className="mt-8 text-sm text-zinc-500">
                Trusted by modern teams building AI-powered products.
            </p>

        </div>
    );
};