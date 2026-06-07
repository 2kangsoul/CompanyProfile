import { useState } from "react";

export default function About(): React.JSX.Element {
  // State untuk mengontrol data popup yang aktif
  const [activePopup, setActivePopup] = useState<{
    title: string;
    description: string;
    img: string;
  } | null>(null);

  // Fungsi untuk menutup popup
  const closePopup = () => setActivePopup(null);

  return (
    <section id="about" className="py-20 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-2xl max-w-6xl mx-auto">
            Didukung oleh{" "}
            <span className="text-purple-400">teknologi modern</span>
            <br />{" "}
            <span className="text-sm">
              untuk membangun produk digital yang cepat, aman, dan mudah diakses
            </span>
          </p>
        </div>

        <div className="relative mx-auto w-fit">
          <img
            src="/assets/illustration.png"
            alt="Skills"
            width={800}
            height={800}
            className="object-cover"
            style={{ width: "auto", height: "auto" }}
          />

          {/* LINGKARAN KONEKTOR DENGAN FOTO */}

          <div
            className="absolute w-9 h-9 border-4 border-purple-470 rounded-full bg-[#110720] shadow-[0_0_15px_rgba(168,85,247,0.6)] z-20 overflow-hidden cursor-pointer hover:scale-125 transition-transform"
            style={{ top: "-5%", left: "33%" }}
            onClick={() =>
              setActivePopup({
                title: "PostgreSQL",
                description:
                  "Sistem database relasional (RDBMS) open-source yang sangat tangguh untuk menyimpan dan mengelola data secara aman.",
                img: "/assets/postgree.png",
              })
            }
          >
            <img
              src="/assets/postgree.png"
              alt="PostgreSQL"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            className="absolute w-9 h-9 border-4 border-purple-470 rounded-full bg-[#110720] shadow-[0_0_15px_rgba(168,85,247,0.6)] z-20 overflow-hidden cursor-pointer hover:scale-125 transition-transform"
            style={{ top: "-5%", left: "39.7%" }}
            onClick={() =>
              setActivePopup({
                title: "JavaScript",
                description:
                  "Bahasa pemrograman inti untuk pengembangan web yang memungkinkan pembuatan fitur interaktif dan dinamis.",
                img: "/assets/javascript.png",
              })
            }
          >
            <img
              src="/assets/javascript.png"
              alt="JavaScript"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            className="absolute w-9 h-9 border-4 border-purple-470 rounded-full bg-[#110720] shadow-[0_0_15px_rgba(168,85,247,0.6)] z-20 overflow-hidden cursor-pointer hover:scale-125 transition-transform"
            style={{ top: "-5%", left: "44.7%" }}
            onClick={() =>
              setActivePopup({
                title: "TypeScript",
                description:
                  "Superset dari JavaScript yang menambahkan static typing untuk meminimalisir error dan mempermudah skala pengembangan.",
                img: "/assets/rypescript.png",
              })
            }
          >
            <img
              src="/assets/rypescript.png"
              alt="TypeScript"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            className="absolute w-9 h-9 border-4 border-purple-470 rounded-full bg-[#110720] shadow-[0_0_15px_rgba(168,85,247,0.6)] z-20 overflow-hidden cursor-pointer hover:scale-125 transition-transform"
            style={{ top: "-5%", left: "51%" }}
            onClick={() =>
              setActivePopup({
                title: "React",
                description:
                  "Library JavaScript yang populer untuk membangun antarmuka pengguna (UI) yang cepat dan interaktif berbasis komponen.",
                img: "/assets/react.png",
              })
            }
          >
            <img
              src="/assets/react.png"
              alt="React"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            className="absolute w-9 h-9 border-4 border-purple-470 rounded-full bg-[#110720] shadow-[0_0_15px_rgba(168,85,247,0.6)] z-20 overflow-hidden cursor-pointer hover:scale-125 transition-transform"
            style={{ top: "-5%", left: "56%" }}
            onClick={() =>
              setActivePopup({
                title: "Node.js",
                description:
                  "Runtime environment JavaScript yang memungkinkan eksekusi kode di sisi server (back-end) dengan performa tinggi.",
                img: "/assets/nodeJs.png",
              })
            }
          >
            <img
              src="/assets/nodeJs.png"
              alt="Node.js"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            className="absolute w-9 h-9 border-4 border-purple-470 rounded-full bg-[#110720] shadow-[0_0_15px_rgba(168,85,247,0.6)] z-20 overflow-hidden cursor-pointer hover:scale-125 transition-transform"
            style={{ top: "-5%", left: "61%" }}
            onClick={() =>
              setActivePopup({
                title: "Express.js",
                description:
                  "Framework web minimalis dan cepat untuk Node.js, sangat cocok untuk membangun RESTful API.",
                img: "/assets/express.png",
              })
            }
          >
            <img
              src="/assets/express.png"
              alt="Express"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* POPUP OVERLAY */}
      {activePopup && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={closePopup}
        >
          <div
            className="bg-[#110720] border border-purple-500/50 rounded-2xl p-8 max-w-sm w-full text-center shadow-[0_0_30px_rgba(168,85,247,0.3)] transform transition-all"
            onClick={(e) => e.stopPropagation()} // Mencegah popup tertutup saat kotaknya diklik
          >
            {/* Bagian ini diperbarui agar foto menjadi bulat sempurna */}
            <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 border-purple-500 bg-[#110720] shadow-[0_0_15px_rgba(168,85,247,0.5)]">
              <img
                src={activePopup.img}
                alt={activePopup.title}
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="text-2xl font-bold text-white mb-3">
              {activePopup.title}
            </h3>
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              {activePopup.description}
            </p>
            <button
              onClick={closePopup}
              className="px-8 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-full transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
