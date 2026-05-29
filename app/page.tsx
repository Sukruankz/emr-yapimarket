"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

type Service = {
  tag: string;
  title: string;
  desc: string;
  detail: string;
  image: string;
};

function CountUp({
  end,
  suffix = "",
  prefix = "",
}: {
  end: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const duration = 1800;
    const step = end / (duration / 16);

    const timer = setInterval(() => {
      current += step;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <>
      {prefix}
      {count}
      {suffix}
    </>
  );
}

const heroImages = [
  "/hero-termal-kamera.webp",
  "/tadilat-tamirat.webp",
  "/dogalgaz-kalorifer.webp",
  "/petek-temizleme.webp",
  "/yagmur-suyu-tesisati.webp",
];

const services: Service[] = [
  {
    tag: "KAÇAK TESPİTİ",
    title: "Termal Kamera ile Kaçak Analizi",
    desc: "Kırmadan, noktasal ve hızlı su kaçağı tespiti.",
    detail:
      "Termal kamera teknolojisi ile duvar, zemin ve fayans kırmadan kaçak noktası tespit edilir. Böylece gereksiz tadilat maliyeti oluşmadan hızlı çözüm sağlanır.",
    image: "/hero-termal-kamera.webp",
  },
  {
    tag: "ISITMA SİSTEMLERİ",
    title: "Doğalgaz ve Kalorifer Tesisatı",
    desc: "Montaj, bakım ve profesyonel tesisat çözümleri.",
    detail:
      "Kombi bağlantısı, kalorifer hattı, radyatör montajı ve doğalgaz tesisatı işlemleri güvenli ve profesyonel şekilde tamamlanır.",
    image: "/dogalgaz-kalorifer.webp",
  },
  {
    tag: "PETEK BAKIMI",
    title: "Petek Temizleme",
    desc: "Isı kaybını azaltan profesyonel petek temizliği.",
    detail:
      "Makine ile petek temizliği yapılarak ısı verimi artırılır. Isınmayan petekler, tortu ve çamur birikintileri profesyonel ekipmanlarla temizlenir.",
    image: "/petek-temizleme.webp",
  },
  {
    tag: "DRENAJ SİSTEMLERİ",
    title: "Yağmur Suyu Tesisatı",
    desc: "Tahliye ve yağmur suyu hatlarında profesyonel çözümler.",
    detail:
      "Çatı, oluk ve yağmur suyu iniş hatlarında tahliye sistemi kurulumu, bakım ve tamir işlemleri yapılır.",
    image: "/yagmur-suyu-tesisati.webp",
  },
  {
    tag: "TADİLAT",
    title: "Tadilat ve Tamirat",
    desc: "Kapsamlı onarım ve yenileme hizmetleri.",
    detail:
      "Banyo, mutfak, kırma-dökme sonrası onarım ve tesisat yenileme işlemleri temiz ve planlı şekilde tamamlanır.",
    image: "/tadilat-tamirat.webp",
  },
];

const reviews = [
  {
    name: "Ezgi Tandoğan",
    job: "Ev Sahibi",
    text: "Ekip çok hızlı geldi. Termal kamera ile kaçağı kırmadan tespit ettiler, işlem temiz ve profesyoneldi.",
  },
  {
    name: "Zeynep Arslan",
    job: "Öğretmen",
    text: "Banyo tadilatımızda tüm tesisat işlemlerini zamanında tamamladılar. Kaliteli ve güvenilir hizmet aldık.",
  },
  {
    name: "Murat Demir",
    job: "İşletmeci",
    text: "Petek temizliği sonrası ısınma fark edilir şekilde arttı. İşlerini titizlikle yapan bir ekip.",
  },
  {
    name: "Ahmet Kaya",
    job: "Apartman Yöneticisi",
    text: "Yağmur suyu hattı ve gider sorunlarımız kısa sürede çözüldü. Gönül rahatlığıyla tavsiye ederim.",
  },
];

export default function Home() {
  const [activeService, setActiveService] = useState<Service>(services[0]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === heroImages.length - 1 ? 0 : prev + 1
      );
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-[#f8fbff] text-slate-900">
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-6">
          <h1 className="text-xl font-black tracking-tight text-slate-950 md:text-2xl">
            EMR<span className="text-blue-500">YAPI</span>MARKET
          </h1>

          <div className="hidden gap-8 text-sm font-semibold text-slate-600 md:flex">
            <a href="#" className="transition hover:text-blue-600">
              Anasayfa
            </a>
            <a href="#hizmetler" className="transition hover:text-blue-600">
              Hizmetler
            </a>
            <a href="#yorumlar" className="transition hover:text-blue-600">
              Yorumlar
            </a>
            <a href="#iletisim" className="transition hover:text-blue-600">
              İletişim
            </a>
          </div>

          <div className="hidden md:block">
            <a
              href="tel:05075997391"
              className="rounded-xl bg-orange-500 px-5 py-3 font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600"
            >
              Hemen Ara
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 font-black text-slate-950 md:hidden"
          >
            ☰
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-5 py-5 md:hidden">
            <div className="grid gap-4 text-sm font-bold text-slate-700">
              <a href="#" onClick={() => setMobileMenuOpen(false)}>
                Anasayfa
              </a>
              <a href="#hizmetler" onClick={() => setMobileMenuOpen(false)}>
                Hizmetler
              </a>
              <a href="#yorumlar" onClick={() => setMobileMenuOpen(false)}>
                Yorumlar
              </a>
              <a href="#iletisim" onClick={() => setMobileMenuOpen(false)}>
                İletişim
              </a>
              <a
                href="tel:05075997391"
                className="mt-2 rounded-xl bg-orange-500 px-5 py-3 text-center font-bold text-white"
              >
                Hemen Ara
              </a>
            </div>
          </div>
        )}
      </nav>

      <section className="relative h-[620px] overflow-hidden md:h-[760px]">
        {heroImages.map((image, index) => (
          <div
            key={image}
            className={`absolute inset-0 transition-all duration-1000 ${
              index === currentSlide
                ? "scale-100 opacity-100"
                : "scale-110 opacity-0"
            }`}
          >
            <Image
              src={image}
              alt="Tesisat hizmeti"
              fill
              priority={index === 0}
              className="object-cover"
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-[#02142d]/65"></div>

        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-5 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl text-white"
          >
            <span className="inline-flex rounded-full bg-blue-500/20 px-4 py-2 text-sm font-bold text-blue-200 backdrop-blur">
              7/24 ACİL TESİSAT SERVİSİ
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-7xl">
              Termal Kamera ile
              <span className="text-orange-400">
                {" "}Kırmadan Kaçak Tespiti
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 md:text-xl md:leading-9">
              Su kaçağı tespiti, tesisat tamiri ve yenileme, doğalgaz
              tesisatı, kalorifer sistemleri, petek temizleme ve tadilat
              hizmetlerinde profesyonel çözümler.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:05075997391"
                className="rounded-xl bg-orange-500 px-8 py-4 text-center font-bold text-white transition hover:bg-orange-600"
              >
                📞 Hemen Ara
              </a>

              <a
                href="https://wa.me/905075997391"
                className="rounded-xl bg-green-500 px-8 py-4 text-center font-bold text-white transition hover:bg-green-600"
              >
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-3 rounded-full transition-all ${
                currentSlide === index
                  ? "w-10 bg-orange-400"
                  : "w-3 bg-white/60"
              }`}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-16">
        <div className="grid gap-6 rounded-[28px] border border-slate-200 bg-white p-6 shadow-xl shadow-blue-100/60 sm:grid-cols-2 md:grid-cols-4 md:p-8">
          <div>
            <h3 className="text-3xl font-black text-blue-500 md:text-4xl">
              🔧 <CountUp end={5000} suffix="+" />
            </h3>
            <p className="mt-2 text-slate-500">Tamamlanan İş</p>
          </div>

          <div>
            <h3 className="text-3xl font-black text-orange-500 md:text-4xl">
              🏆 <CountUp end={15} suffix="+" />
            </h3>
            <p className="mt-2 text-slate-500">Yıllık Tecrübe</p>
          </div>

          <div>
            <h3 className="text-3xl font-black text-green-500 md:text-4xl">
              ⏱️ 24/7
            </h3>
            <p className="mt-2 text-slate-500">Acil Servis</p>
          </div>

          <div>
            <h3 className="text-3xl font-black text-purple-500 md:text-4xl">
              ⭐ <CountUp end={98} prefix="%" />
            </h3>
            <p className="mt-2 text-slate-500">Memnuniyet</p>
          </div>
        </div>
      </section>

      <section id="hizmetler" className="mx-auto max-w-7xl px-5 py-16 md:px-6 md:py-20">
        <div className="mb-12 text-center md:mb-14">
          <span className="text-sm font-black tracking-[0.2em] text-blue-500 md:tracking-[0.3em]">
            HİZMETLERİMİZ
          </span>

          <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-5xl">
            Profesyonel Tesisat Çözümleri
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Hizmetlerin üzerine gelerek detayları inceleyin. Uzman ekibimiz her
            işlemde hızlı, temiz ve garantili çözüm sunar.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="grid gap-5 md:grid-cols-2 lg:col-span-2">
            {services.map((service) => (
              <div
                key={service.title}
                onMouseEnter={() => setActiveService(service)}
                onClick={() => setActiveService(service)}
                className="group cursor-pointer overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-lg shadow-slate-200/70 transition-all duration-500 hover:-translate-y-2 hover:border-[#0b1f3a] hover:bg-[#0b1f3a] hover:shadow-2xl"
              >
                <div className="relative h-44 overflow-hidden md:h-48">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent opacity-60"></div>
                </div>

                <div className="p-5 md:p-6">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-500/80 transition group-hover:text-blue-300 md:tracking-[0.25em]">
                    {service.tag}
                  </span>

                  <h3 className="mt-3 text-lg font-bold leading-snug text-slate-950 transition group-hover:text-white md:text-xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500 transition group-hover:text-slate-300">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}

            <div
              onMouseEnter={() => setActiveService(services[0])}
              onClick={() => setActiveService(services[0])}
              className="group flex cursor-pointer items-center justify-center rounded-[28px] border border-blue-200 bg-blue-50 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#0b1f3a] hover:bg-[#0b1f3a] hover:shadow-2xl md:p-10"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-blue-500 transition group-hover:text-blue-300">
                  EK HİZMETLER
                </span>

                <h3 className="mt-4 text-2xl font-black text-slate-950 transition group-hover:text-white md:text-3xl">
                  + Birçok Hizmet
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500 transition group-hover:text-slate-300">
                  Tesisat yenileme, lavabo açma, gider açma, su kaçağı tespiti
                  ve daha fazlası.
                </p>
              </div>
            </div>
          </div>

          <motion.div
            key={activeService.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="h-fit rounded-[32px] border border-blue-100 bg-white p-6 shadow-2xl shadow-blue-100 md:p-8 lg:sticky lg:top-28"
          >
            <div className="relative h-48 overflow-hidden rounded-3xl md:h-56">
              <Image
                src={activeService.image}
                alt={activeService.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="mt-6">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">
                SEÇİLİ HİZMET
              </span>

              <h3 className="mt-3 text-2xl font-black text-slate-950 md:text-3xl">
                {activeService.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-500">
                {activeService.detail}
              </p>

              <div className="mt-6 grid gap-3">
                <div className="rounded-2xl bg-blue-50 p-4 text-sm font-semibold text-blue-600">
                  ✓ Profesyonel ekip
                </div>

                <div className="rounded-2xl bg-orange-50 p-4 text-sm font-semibold text-orange-600">
                  ✓ Hızlı müdahale
                </div>

                <div className="rounded-2xl bg-green-50 p-4 text-sm font-semibold text-green-600">
                  ✓ Garantili işçilik
                </div>
              </div>

              <a
                href="tel:05075997391"
                className="mt-7 block rounded-2xl bg-orange-500 py-4 text-center font-bold text-white transition hover:bg-orange-600"
              >
                Bu Hizmet İçin Hemen Ara
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="iletisim" className="mx-auto max-w-7xl px-5 py-16 md:px-6 md:py-20">
        <div className="grid items-center gap-8 rounded-[32px] border border-blue-100 bg-white p-6 shadow-xl shadow-blue-100/70 md:grid-cols-3 md:p-10">
          <div className="text-6xl md:text-7xl">🎧</div>

          <div>
            <h2 className="text-2xl font-black text-slate-950 md:text-3xl">
              7/24 Acil Tesisat Servisi
            </h2>
            <p className="mt-3 text-slate-500">
              Hızlı çözüm için hemen arayın, profesyonel ekibimiz en kısa
              sürede yanınızda olsun.
            </p>
          </div>

          <div className="text-left md:text-right">
            <a
              href="tel:05075997391"
              className="text-3xl font-black text-orange-500 md:text-4xl"
            >
              0507 599 73 91
            </a>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row md:justify-end">
              <a
                href="https://wa.me/905075997391"
                className="rounded-xl bg-green-500 px-5 py-3 text-center font-bold text-white transition hover:bg-green-600"
              >
                WhatsApp
              </a>

              <a
                href="tel:05075997391"
                className="rounded-xl bg-orange-500 px-5 py-3 text-center font-bold text-white transition hover:bg-orange-600"
              >
                Hemen Ara
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="yorumlar" className="mx-auto max-w-7xl px-5 py-16 md:px-6 md:py-24">
        <div className="mb-12 md:mb-14">
          <span className="text-sm font-black tracking-[0.2em] text-blue-500 md:tracking-[0.3em]">
            MÜŞTERİ YORUMLARI
          </span>

          <h2 className="mt-4 max-w-3xl text-3xl font-black leading-tight text-slate-950 md:text-5xl">
            Müşterilerimizin bizimle yaşadığı deneyimler
          </h2>
        </div>

        <div className="overflow-hidden">
          <motion.div
            className="flex gap-5 md:gap-8"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 24,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...reviews, ...reviews].map((item, index) => (
              <div
                key={index}
                className="min-w-[320px] rounded-[28px] border border-slate-200 bg-white p-6 shadow-xl shadow-blue-100/50 md:min-w-[520px] md:rounded-[32px] md:p-10"
              >
                <div className="text-6xl font-black leading-none text-blue-500 md:text-7xl">
                  “
                </div>

                <p className="mt-4 text-lg font-bold leading-8 text-slate-950 md:text-2xl md:leading-10">
                  {item.text}
                </p>

                <div className="mt-8 flex items-center gap-4 md:mt-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-lg font-black text-blue-600 md:h-14 md:w-14 md:text-xl">
                    {item.name.charAt(0)}
                  </div>

                  <div>
                    <h4 className="font-black text-slate-950">{item.name}</h4>
                    <p className="text-sm text-slate-500">{item.job}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <footer className="bg-gradient-to-br from-[#02142d] via-[#03224c] to-[#02142d] text-white">
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-16">
          <div className="grid gap-10 md:grid-cols-4 md:gap-12">
            <div>
              <h2 className="text-2xl font-black md:text-3xl">
                EMR<span className="text-blue-400">YAPI</span>MARKET
              </h2>

              <div className="mt-4 h-1 w-16 rounded-full bg-blue-500"></div>

              <p className="mt-6 leading-8 text-slate-300">
                Su kaçağı tespiti, tesisat tamiri ve yenileme, doğalgaz,
                kalorifer, petek temizleme, tadilat ve tamirat hizmetlerinde
                profesyonel çözümler.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold">Hizmetlerimiz</h3>

              <ul className="mt-6 space-y-4 text-slate-300">
                <li>› Termal Kamera ile Kaçak Analizi</li>
                <li>› Doğalgaz ve Kalorifer Tesisatı</li>
                <li>› Petek Temizleme</li>
                <li>› Yağmur Suyu Tesisatı</li>
                <li>› Tadilat ve Tamirat</li>
                <li>› Lavabo ve Gider Açma</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold">Bize Ulaşın</h3>

              <div className="mt-6 space-y-5 text-slate-300">
                <div>📞 0507 599 73 91</div>
                <div>💬 WhatsApp Destek</div>
                <div>📧 info@emryapimarket.com</div>
                <div>🕒 7/24 Acil Servis</div>
                <div>📍 Ankara / Türkiye</div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold">Hemen Ulaşın</h3>

              <p className="mt-6 leading-7 text-slate-300">
                Acil tesisat sorunlarınız için bizi hemen arayın. Uzman
                ekibimiz kısa sürede adresinizde olsun.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href="https://wa.me/905075997391"
                  className="rounded-xl bg-green-500 py-4 text-center font-bold text-white transition hover:bg-green-600"
                >
                  WhatsApp'tan Yaz
                </a>

                <a
                  href="tel:05075997391"
                  className="rounded-xl bg-orange-500 py-4 text-center font-bold text-white transition hover:bg-orange-600"
                >
                  Hemen Ara
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-slate-400 md:flex-row md:justify-between md:px-6">
            <span>© 2026 EMR Yapı Market. Tüm hakları saklıdır.</span>

            <div className="flex gap-6">
              <span>Gizlilik Politikası</span>
              <span>Kullanım Şartları</span>
            </div>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/905075997391"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-2xl text-white shadow-2xl transition hover:bg-green-600 md:bottom-6 md:right-6 md:h-16 md:w-16 md:text-3xl"
      >
        💬
      </a>
    </main>
  );
}