const points = [
  {
    icon: "🏆",
    title: "Berpengalaman 10+ Tahun",
    desc: "Sejak 2014, kami telah dipercaya oleh ribuan pelanggan di seluruh kota.",
  },
  {
    icon: "🎓",
    title: "Teknisi Bersertifikat",
    desc: "Semua teknisi kami telah tersertifikasi dan mengikuti pelatihan rutin.",
  },
  {
    icon: "⚡",
    title: "Respon Cepat",
    desc: "Kami berkomitmen hadir dalam 1-3 jam setelah pemesanan dikonfirmasi.",
  },
  {
    icon: "💎",
    title: "Garansi Kepuasan",
    desc: "Setiap pekerjaan kami bergaransi. Tidak puas? Kami perbaiki gratis.",
  },
];

export default function About() {
  return (
    <section id="tentang" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-4xl blur-2xl opacity-70" />
              <img
                src="/images/about.jpg"
                alt="Tim ArcticCool"
                className="relative w-full h-[500px] object-cover rounded-3xl shadow-2xl shadow-blue-200/50"
              />
            </div>

            {/* Floating Cards */}
            <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl p-5 shadow-2xl shadow-gray-200/80 border border-gray-100 max-w-[200px]">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-xl">✅</div>
                <div>
                  <p className="text-2xl font-black text-gray-900">5.000+</p>
                  <p className="text-xs text-gray-500">Pekerjaan Selesai</p>
                </div>
              </div>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-1">Rating 4.9/5.0</p>
            </div>

            <div className="absolute -top-8 -left-8 bg-white rounded-2xl p-4 shadow-2xl shadow-gray-200/80 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Layanan 24/7</p>
                  <p className="text-xs text-gray-500">Siap setiap saat</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="order-1 lg:order-2">
            <span className="inline-block bg-blue-100 text-blue-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              🏢 Tentang Kami
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-6 leading-tight">
              Dipercaya Ribuan{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                Pelanggan
              </span>{" "}
              Sejak 2014
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              <strong className="text-gray-800">ArcticCool</strong> adalah perusahaan jasa service AC terpercaya yang berdiri sejak 2014. Kami berkomitmen memberikan layanan terbaik dengan teknisi profesional, peralatan modern, dan harga yang transparan.
            </p>
            <p className="text-gray-500 leading-relaxed mb-10">
              Dengan tim lebih dari 50 teknisi bersertifikat, kami siap melayani seluruh wilayah Jakarta, Bogor, Depok, Tangerang, dan Bekasi. Kepuasan pelanggan adalah prioritas utama kami.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              {points.map((point) => (
                <div key={point.title} className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50/50 transition-colors">
                  <span className="text-2xl">{point.icon}</span>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">{point.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20bertanya%20tentang%20layanan%20ArcticCool"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-7 py-4 rounded-2xl font-bold shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 transition-all duration-200"
            >
              Konsultasi Gratis
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
