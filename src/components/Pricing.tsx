const packages = [
  {
    name: "Paket Basic",
    price: "Rp 80.000",
    period: "/ unit",
    desc: "Cocok untuk perawatan AC standar rumah tangga",
    color: "from-gray-100 to-gray-50",
    border: "border-gray-200",
    badge: null,
    features: [
      { text: "Cuci unit indoor", included: true },
      { text: "Bersihkan filter", included: true },
      { text: "Cek kondisi AC", included: true },
      { text: "Cek freon (tidak termasuk isi)", included: true },
      { text: "Garansi 7 hari", included: true },
      { text: "Isi freon", included: false },
      { text: "Cuci unit outdoor", included: false },
      { text: "Prioritas respon", included: false },
    ],
    cta: "Pesan Basic",
    ctaColor: "bg-gray-800 hover:bg-gray-700",
  },
  {
    name: "Paket Standar",
    price: "Rp 150.000",
    period: "/ unit",
    desc: "Layanan terlengkap dan paling diminati pelanggan",
    color: "from-blue-600 to-cyan-500",
    border: "border-blue-500",
    badge: "⭐ Terpopuler",
    features: [
      { text: "Cuci unit indoor", included: true },
      { text: "Bersihkan filter", included: true },
      { text: "Cek kondisi menyeluruh", included: true },
      { text: "Cek freon (tidak termasuk isi)", included: true },
      { text: "Garansi 14 hari", included: true },
      { text: "Cuci unit outdoor", included: true },
      { text: "Disinfektan antibakteri", included: true },
      { text: "Prioritas respon", included: false },
    ],
    cta: "Pesan Standar",
    ctaColor: "bg-white text-blue-600 hover:bg-blue-50",
  },
  {
    name: "Paket Premium",
    price: "Rp 350.000",
    period: "/ unit",
    desc: "Layanan premium untuk AC bisnis dan komersial",
    color: "from-gray-100 to-gray-50",
    border: "border-gray-200",
    badge: null,
    features: [
      { text: "Cuci unit indoor & outdoor", included: true },
      { text: "Bersihkan filter & evaporator", included: true },
      { text: "Cek dan isi freon (1 kg)", included: true },
      { text: "Garansi 30 hari", included: true },
      { text: "Disinfektan antibakteri", included: true },
      { text: "Cuci kimia unit indoor", included: true },
      { text: "Laporan kondisi AC", included: true },
      { text: "Prioritas respon 24 jam", included: true },
    ],
    cta: "Pesan Premium",
    ctaColor: "bg-blue-600 hover:bg-blue-700 text-white",
  },
];

export default function Pricing() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-blue-100 text-blue-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            💰 Harga Layanan
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-5">
            Paket Harga yang{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              Terjangkau
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan Anda. Semua paket sudah termasuk biaya teknisi dan jasa pengerjaan.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <div
              key={pkg.name}
              className={`relative rounded-3xl border-2 ${pkg.border} overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                idx === 1 ? "shadow-2xl shadow-blue-200/60 scale-105" : "shadow-sm"
              }`}
            >
              {/* Badge */}
              {pkg.badge && (
                <div className="absolute top-0 left-0 right-0 text-center py-2 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-cyan-500">
                  {pkg.badge}
                </div>
              )}

              {/* Header */}
              <div className={`bg-gradient-to-br ${pkg.color} p-8 ${pkg.badge ? "pt-12" : ""}`}>
                <h3 className={`text-xl font-bold mb-1 ${idx === 1 ? "text-white" : "text-gray-900"}`}>
                  {pkg.name}
                </h3>
                <p className={`text-sm mb-4 ${idx === 1 ? "text-blue-100" : "text-gray-500"}`}>{pkg.desc}</p>
                <div className="flex items-end gap-1">
                  <span className={`text-4xl font-black ${idx === 1 ? "text-white" : "text-gray-900"}`}>
                    {pkg.price}
                  </span>
                  <span className={`text-sm mb-1 ${idx === 1 ? "text-blue-100" : "text-gray-500"}`}>
                    {pkg.period}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div className="p-8 flex flex-col flex-1 bg-white">
                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((feat) => (
                    <li key={feat.text} className="flex items-center gap-3 text-sm">
                      {feat.included ? (
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-gray-300 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                      <span className={feat.included ? "text-gray-700" : "text-gray-400"}>{feat.text}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20memesan%20${encodeURIComponent(pkg.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full flex items-center justify-center gap-2 ${pkg.ctaColor} px-6 py-3.5 rounded-xl text-sm font-bold transition-all duration-200 shadow-sm hover:shadow-md`}
                >
                  {pkg.cta}
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-sm text-gray-400 mt-8">
          * Harga belum termasuk spare part tambahan jika diperlukan. Harga final dikonfirmasi sebelum pengerjaan dimulai.
        </p>
      </div>
    </section>
  );
}
