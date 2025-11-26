import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactPage() {
    return (
        <div
            className="min-h-screen text-black"
            style={{
                backgroundImage: "url('/BACKGROUND FOR CONTACT.png')",
                backgroundSize: "cover"
            }}
        >
            <div className="bg-black/20 min-h-screen">
                <Navbar />

                <main className="max-w-4xl mx-auto px-6 py-20">
                    <h1 className="text-4xl font-bold mb-4">Contact Us!</h1>

                    <p className="text-lg mb-6">
                        Let’s bring ideas to life together!
                    </p>

                    <form className="flex flex-col gap-4 mb-8">
                        <input
                            className="p-3 rounded-xl bg-white/70 border border-black text-black"
                            placeholder="Enter Your Name"
                        />
                        <input
                            className="p-3 rounded-xl bg-white/70 border border-black text-black"
                            placeholder="Enter Your Email"
                        />
                        <textarea
                            rows={6}
                            className="p-3 rounded-xl bg-white/70 border border-black text-black"
                            placeholder="Message"
                        />
                        <button className="bg-black text-white font-bold py-3 rounded-xl">
                            SEND
                        </button>
                    </form>

                    <p className="text-white">
                        FB Page:{" "}
                        <a
                            href="https://www.facebook.com/profile.php?id=61568449150668"
                            className="underline text-white"
                        >
                            https://www.facebook.com/profile.php?id=61568449150668
                        </a>
                    </p>
                </main>

                <Footer />
            </div>
        </div>
    );
}
