import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
    return (
        <main className="min-h-screen bg-white dark:bg-black">
            <Navbar />
            <Hero />
            <Experience />
            <Projects />
            <Skills />
            <Contact />

            <footer className="py-8 text-center text-sm text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-900">
                <p>© {new Date().getFullYear()} All rights reserved.</p>
            </footer>
        </main>
    );
}
