import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
    return (
        <div
            className="min-h-screen text-white"
            style={{
                backgroundImage: "url('/BACKGROUND FOR HOME.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Dark overlay */}
            <div className="bg-black/30 min-h-screen">
                <Navbar />

                {/* HERO CONTENT */}
                <main className="flex justify-center items-center min-h-[85vh] px-6">
                    <div className="max-w-4xl text-center">

                        {/* Logo instead of text */}
                        <img
                            src="/Logo 3.png"
                            alt="AZEJAN Logo"
                            className="mx-auto mb-10 w-[70%] max-w-xl"
                        />

                        {/* Main paragraph (white text) */}
                        <p className="text-2xl font-medium text-white leading-relaxed max-w-3xl mx-auto">
                            We're the animation group that turns wild ideas into stunning visuals.
                            Whether it’s characters, worlds, or full cinematic moments — we make it
                            move, we make it shine, and we make it unforgettable.
                        </p>
                    </div>
                </main>

                <Footer />
            </div>
        </div>
    );
}
