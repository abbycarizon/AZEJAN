import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
    return (
        <div
            className="min-h-screen text-black"
            style={{
                backgroundImage: "url('/BACKGROUND FOR PAGES.png')",
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}
        >
            {/* Transparent dark overlay like your other pages */}
            <div className="bg-black/20 min-h-screen">
                <Navbar />

                <main className="max-w-6xl mx-auto px-6 py-20">
                    <h1 className="text-4xl font-bold text-center mb-12">
                        Meet the Team
                    </h1>

                    <div className="flex flex-col lg:flex-row items-center gap-12">

                        {/* LEFT — Circular Team Image */}
                        <div className="flex justify-center w-full lg:w-1/2">
                            <img
                                src="/Meet The Team.png"
                                alt="Meet The Team"
                                className="w-80 h-80 rounded-full shadow-xl border-[14px] border-[#D3A8D4]"
                            />
                        </div>

                        {/* RIGHT — Team Description */}
                        <div className="w-full lg:w-1/2 text-lg leading-relaxed">
                            <p className="mb-6">
                                At AZEJAN, we are a team of passionate artists, storytellers,
                                and dream-builders dedicated to crafting immersive animated worlds.
                                Every member of our group brings a unique talent that strengthens our creative force:
                            </p>

                            <ul className="space-y-4">
                                <li>
                                    <span className="font-bold">• Emman Eusebio</span><br />
                                    Leader and Lead Animator / Rigger
                                </li>

                                <li>
                                    <span className="font-bold">• Abigail Carizon</span><br />
                                    Assistant Leader, Environment Modeler, Sound and Video Editor
                                </li>

                                <li>
                                    <span className="font-bold">• Zed Blanco</span><br />
                                    Character Model, Texture and Lighting Artist
                                </li>

                                <li>
                                    <span className="font-bold">• JM Hernandez</span><br />
                                    Concept Artist and Generalist
                                </li>

                                <li>
                                    <span className="font-bold">• Angelo Marasigan</span><br />
                                    Environment Modeler and Animator
                                </li>
                            </ul>
                        </div>

                    </div>
                </main>

                <Footer />
            </div>
        </div>
    );
}
