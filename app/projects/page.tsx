import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WorksSection from "../components/WorksSection";

export default function ProjectsPage() {
    return (
        <div
            className="min-h-screen text-shadow-white-200"
            style={{
                backgroundImage: "url('/BACKGROUND FOR PAGES.png')",
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}
        >
            <div className="bg-black/30 min-h-screen">
                <Navbar />

                <main className="max-w-6xl mx-auto px-6">
                    <WorksSection />
                </main>

                <Footer />
            </div>
        </div>
    );
}
