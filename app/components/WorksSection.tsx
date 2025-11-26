import Card from "./Card";

export default function WorksSection() {
    const projects = [
        { name: "In Your Dreams ", img: "/poster.png" },
        { name: "Egocentrism ", img: "/AZEJAN_EgoPoster.PNG" },
        { name: "Arcane Ailes", img: "/Arcane Ailes.jpg" },
    ];



    const films = [
        {
            name: "In Your Dreams Trailer",
            img: "/trailerss.png",
            url: "https://www.facebook.com/share/v/15NBVJuPfFa/",
        },
        {
            name: "In Your Dreams Film",
            img: "/IYD.png",
            url: "https://youtu.be/E-KXEcGUV04",
        },
        {
            name: "Egocentrism",
            img: "/EGO.png",
            url: "https://youtu.be/Owh6tghI-9A",
        },
    ];

    return (
        <section className="py-20 text-center">
            {/* Projects Section */}
            <h2 className="text-4xl font-bold text-shadow-white-200 mb-12">POSTERS</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14 max-w-6xl mx-auto px-6">
                {projects.map((item, idx) => (
                    <Card key={idx} name={item.name} img={item.img} />
                ))}
            </div>

            {/* Films Section */}
            <h2 className="text-4xl font-bold text-shadow-white-200 mt-20 mb-12">TRAILER AND FILMS</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14 max-w-6xl mx-auto px-6">
                {films.map((item, idx) => (
                    <Card key={idx} name={item.name} img={item.img} url={item.url} />
                ))}
            </div>
        </section>
    );
}
