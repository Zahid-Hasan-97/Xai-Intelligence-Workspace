import { Container } from "../layout/Container";
import { HeroBackground } from "./HeroBackground";
import { HeroContent } from "./HeroContent";
import { HeroVisual } from "./HeroVisual";

export const Hero = () => {
    return (
        <section className="relative min-h-screen overflow-hidden">
            <HeroBackground />

            <Container>
                <div className="grid min-h-screen items-center gap-16 lg:grid-cols-2">
                    <HeroContent />
                    <HeroVisual />
                </div>
            </Container>
        </section>
    );
};