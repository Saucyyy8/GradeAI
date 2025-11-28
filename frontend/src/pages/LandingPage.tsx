import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { FAQ } from "@/components/FAQ";
import { BlogSection } from "@/components/BlogSection";
import { Footer } from "@/components/Footer";

export const LandingPage = () => {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-cyan-500/30">
            <Navbar />
            <main>
                <Hero />
                <Features />
                <BlogSection />
                <FAQ />
            </main>
            <Footer />
        </div>
    );
};
