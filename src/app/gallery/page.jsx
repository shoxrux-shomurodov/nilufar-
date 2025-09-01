export default function Gallery() {
  const images = [
    "/imgs/flowers1.jpg",
    "/imgs/flowers2.jpg",
    "/imgs/flowers3.jpg",
    "/imgs/flowers4.jpg",
    "/imgs/flowers5.jpg",
    "/imgs/flowers6.jpg",
    "/imgs/flowers7.jpg",
    "/imgs/flowers8.jpg",
    "/imgs/flowers9.jpg",
    "/imgs/flowers10.jpg",
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {images.map((src, i) => (
        <div
          key={i}
          className="rounded-2xl overflow-hidden shadow-lg border-4 border-pink-200 hover:scale-105 transition"
        >
          <img src={src} alt="Romantic" className="w-full h-full object-cover" />
        </div>
      ))}
    </section> );}