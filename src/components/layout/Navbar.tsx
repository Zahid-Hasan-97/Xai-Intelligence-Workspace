export const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/80 backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">

                {/* Logo */}
                <div>
                    <h1 className="cursor-pointer text-2xl font-bold tracking-tight text-zinc-900">
                        Xai
                    </h1>
                </div>

                {/* Navigation */}
                <div className="flex items-center gap-10 text-[15px] font-medium text-zinc-600">
                    <a
                        href="#"
                        className="transition-colors duration-300 hover:text-zinc-900"
                    >
                        Product
                    </a>

                    <a
                        href="#"
                        className="transition-colors duration-300 hover:text-zinc-900"
                    >
                        Workflow
                    </a>

                    <a
                        href="#"
                        className="transition-colors duration-300 hover:text-zinc-900"
                    >
                        Dashboard
                    </a>

                    <a
                        href="#"
                        className="transition-colors duration-300 hover:text-zinc-900"
                    >
                        Pricing
                    </a>
                </div>

                {/* CTA */}
                <button className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-800 hover:shadow-lg">
                    Get Started
                </button>

            </div>
        </nav>
    );
};