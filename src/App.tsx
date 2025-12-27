import { useState, useEffect } from 'react';


// Icons as SVG components
const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const CreditCardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const GlobeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const TrophyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const CertificateIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
  </svg>
);

const MapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
  </svg>
);

const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

const LinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

// Navbar Component
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#tentang', label: 'Tentang Kami' },
    { href: '#layanan', label: 'Layanan' },
    { href: '#properti', label: 'Properti' },
    { href: '#jaringan', label: 'Jaringan' },
    { href: '#kontak', label: 'Kontak' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-brighton-dark/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-brighton-yellow">
              <span className="text-xl font-bold text-brighton-dark">B</span>
            </div>
            <span className="hidden text-xl font-bold text-white sm:block">Brighton Real Estate</span>
          </a>

          {/* Desktop Navigation */}
          <div className="items-center hidden space-x-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-medium text-gray-300 transition-colors duration-300 hover:text-brighton-yellow"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/628123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brighton-yellow text-brighton-dark px-6 py-2.5 rounded-full font-semibold hover:bg-yellow-400 transition-all duration-300 hover:scale-105"
            >
              Hubungi Kami
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-white md:hidden"
          >
            {isOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="pb-6 md:hidden bg-brighton-dark/95 backdrop-blur-md rounded-b-2xl animate-fadeIn">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-gray-300 transition-colors hover:text-brighton-yellow"
              >
                {link.label}
              </a>
            ))}
            <div className="px-4 pt-4">
              <a
                href="https://wa.me/628123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-6 py-3 font-semibold text-center transition-colors rounded-full bg-brighton-yellow text-brighton-dark hover:bg-yellow-400"
              >
                Hubungi Kami
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero Section
const Hero = () => {
  return (
    <section className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-brighton-dark via-brighton-gray to-brighton-dark">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFD700' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brighton-dark to-transparent" />

      <div className="relative z-10 px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
        <div className="animate-fadeInUp">
          <span className="inline-block px-4 py-2 mb-6 text-sm font-semibold border rounded-full bg-brighton-yellow/20 text-brighton-yellow border-brighton-yellow/30">
            #1 Real Estate Network di Indonesia
          </span>
        </div>

        <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl md:text-6xl lg:text-7xl animate-fadeInUp animation-delay-200">
          Mimpi Jadi Nyata <br />
          <span className="text-brighton-yellow">Bersama Brighton</span>
        </h1>

        <p className="max-w-3xl mx-auto mb-10 text-lg text-gray-300 sm:text-xl animate-fadeInUp animation-delay-400">
          Jaringan agen properti tersertifikasi terbesar dengan <strong className="text-white">75+ cabang</strong> di <strong className="text-white">27+ kota</strong> di seluruh Indonesia. 
          Wujudkan impian properti Anda bersama kami.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row animate-fadeInUp animation-delay-600">
          <a
            href="#properti"
            className="flex items-center gap-2 px-8 py-4 text-lg font-bold transition-all duration-300 rounded-full shadow-lg group bg-brighton-yellow text-brighton-dark hover:bg-yellow-400 hover:scale-105 hover:shadow-brighton-yellow/30"
          >
            Cari Properti
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </a>
          <a
            href="https://wa.me/628123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 text-lg font-bold text-white transition-all duration-300 border-2 border-white rounded-full group hover:bg-white hover:text-brighton-dark"
          >
            Hubungi Agen
            <WhatsAppIcon />
          </a>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-16 text-gray-400 animate-fadeIn animation-delay-600">
          <div className="flex items-center gap-2">
            <CertificateIcon />
            <span className="text-sm">Tersertifikasi LSP</span>
          </div>
          <div className="flex items-center gap-2">
            <UsersIcon />
            <span className="text-sm">95K+ Followers</span>
          </div>
          <div className="flex items-center gap-2">
            <MapIcon />
            <span className="text-sm">27+ Kota</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute -translate-x-1/2 bottom-8 left-1/2 animate-bounce">
        <ChevronDownIcon />
      </div>
    </section>
  );
};

// About Section
const About = () => {
  const stats = [
    { number: '75+', label: 'Cabang' },
    { number: '27+', label: 'Kota' },
    { number: '95K+', label: 'Followers' },
    { number: '1000+', label: 'Agen Tersertifikasi' },
  ];

  return (
    <section id="tentang" className="py-20 bg-white md:py-32">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image/Visual */}
          <div className="relative">
            <div className="relative overflow-hidden aspect-square bg-gradient-to-br from-brighton-yellow/20 to-brighton-gold/20 rounded-3xl">
              <div className="absolute flex items-center justify-center inset-4 bg-gradient-to-br from-brighton-dark to-brighton-gray rounded-2xl">
                <div className="p-8 text-center">
                  <div className="flex items-center justify-center w-24 h-24 mx-auto mb-6 bg-brighton-yellow rounded-2xl animate-pulse-glow">
                    <span className="text-5xl font-bold text-brighton-dark">B</span>
                  </div>
                  <h3 className="mb-2 text-2xl font-bold text-white">Brighton Real Estate</h3>
                  <p className="font-semibold text-brighton-yellow">Mimpi Jadi Nyata</p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute w-24 h-24 rounded-full -top-4 -right-4 bg-brighton-yellow opacity-20" />
              <div className="absolute w-32 h-32 rounded-full -bottom-4 -left-4 bg-brighton-gold opacity-20" />
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-sm font-semibold tracking-wider uppercase text-brighton-gold">Tentang Kami</span>
            <h2 className="mt-4 mb-6 text-3xl font-bold md:text-4xl lg:text-5xl text-brighton-dark">
              Jaringan Agen Properti <span className="text-brighton-gold">Terpercaya</span> di Indonesia
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-gray-600">
              Brighton Real Estate adalah jaringan agen properti tersertifikasi terbesar di Indonesia. 
              Dengan standar profesionalisme tinggi dan sertifikasi dari <strong>@lspbrighton</strong>, 
              setiap agen kami siap memberikan layanan terbaik untuk kebutuhan properti Anda.
            </p>
            <p className="mb-8 text-lg leading-relaxed text-gray-600">
              Dari pembelian, penjualan, hingga pembiayaan KPR — kami hadir sebagai partner terpercaya 
              dalam mewujudkan mimpi properti Anda.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {stats.map((stat, index) => (
                <div key={index} className="p-4 text-center bg-brighton-light rounded-xl">
                  <div className="text-3xl font-bold md:text-4xl text-brighton-gold">{stat.number}</div>
                  <div className="mt-1 text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Services Section
const Services = () => {
  const services = [
    {
      icon: <HomeIcon />,
      title: 'Jual Beli Properti',
      description: 'Layanan jual beli properti profesional dengan agen tersertifikasi. Temukan rumah impian atau jual properti Anda dengan harga terbaik.',
      handle: '@brighton.realestate',
    },
    {
      icon: <CreditCardIcon />,
      title: 'KPR & Pembiayaan',
      description: 'Solusi pembiayaan KPR terlengkap dengan proses cepat dan mudah. Konsultasi gratis untuk kredit properti impian Anda.',
      handle: '@hi.fastloan',
    },
    {
      icon: <ShieldCheckIcon />,
      title: 'Property Checking',
      description: 'Verifikasi legalitas dan kondisi properti secara menyeluruh. Pastikan investasi Anda aman dan terpercaya.',
      handle: '@rumahbrightton',
    },
    {
      icon: <GlobeIcon />,
      title: 'Proyek Internasional',
      description: 'Akses ke proyek properti internasional premium. Investasi global dengan dukungan tim ahli Brighton.',
      handle: '@renix.global',
    },
  ];

  return (
    <section id="layanan" className="py-20 md:py-32 bg-brighton-light">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <span className="text-sm font-semibold tracking-wider uppercase text-brighton-gold">Layanan Kami</span>
          <h2 className="mt-4 mb-6 text-3xl font-bold md:text-4xl lg:text-5xl text-brighton-dark">
            Solusi <span className="text-brighton-gold">Lengkap</span> untuk Properti Anda
          </h2>
          <p className="text-lg text-gray-600">
            Dari pencarian properti hingga pembiayaan, kami menyediakan layanan menyeluruh untuk memenuhi semua kebutuhan properti Anda.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 transition-all duration-500 bg-white border border-gray-100 shadow-lg group rounded-2xl hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="flex items-center justify-center w-16 h-16 mb-6 transition-all duration-300 bg-brighton-yellow/20 rounded-xl text-brighton-gold group-hover:bg-brighton-yellow group-hover:text-brighton-dark">
                {service.icon}
              </div>
              <h3 className="mb-3 text-xl font-bold text-brighton-dark">{service.title}</h3>
              <p className="mb-4 leading-relaxed text-gray-600">{service.description}</p>
              <span className="text-sm font-semibold text-brighton-gold">{service.handle}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Why Choose Us Section
const WhyChoose = () => {
  const reasons = [
    {
      icon: <TrophyIcon />,
      title: '#1 Real Estate Network',
      description: 'Jaringan agen properti terbesar dan terpercaya di Indonesia dengan track record terbaik.',
    },
    {
      icon: <CertificateIcon />,
      title: 'Agen Tersertifikasi',
      description: 'Setiap agen Brighton telah tersertifikasi profesional dari LSP Brighton untuk layanan terbaik.',
    },
    {
      icon: <MapIcon />,
      title: 'Jangkauan Nasional',
      description: '75+ cabang di 27+ kota di seluruh Indonesia, siap melayani kebutuhan properti Anda.',
    },
    {
      icon: <UsersIcon />,
      title: 'Dipercaya 95K+ Pengikut',
      description: 'Komunitas besar yang mempercayakan kebutuhan properti mereka kepada Brighton.',
    },
  ];

  return (
    <section className="relative py-20 overflow-hidden md:py-32 bg-gradient-to-br from-brighton-dark via-brighton-gray to-brighton-dark">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 rounded-full w-96 h-96 bg-brighton-yellow/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 rounded-full w-96 h-96 bg-brighton-gold/10 blur-3xl" />

      <div className="relative z-10 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <span className="text-sm font-semibold tracking-wider uppercase text-brighton-yellow">Mengapa Brighton</span>
          <h2 className="mt-4 mb-6 text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            Pilihan <span className="text-brighton-yellow">Tepat</span> untuk Properti Anda
          </h2>
          <p className="text-lg text-gray-300">
            Brighton Real Estate hadir sebagai mitra terpercaya dalam perjalanan properti Anda dengan berbagai keunggulan.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="p-8 text-center transition-all duration-300 border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 group"
            >
              <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 transition-transform duration-300 bg-brighton-yellow/20 rounded-2xl text-brighton-yellow group-hover:scale-110">
                {reason.icon}
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">{reason.title}</h3>
              <p className="text-gray-400">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Featured Properties Section
const Properties = () => {
  const properties = [
    {
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
      title: 'Rumah Mewah Jakarta Selatan',
      location: 'Kemang, Jakarta Selatan',
      price: 'Rp 8.5 Miliar',
      type: 'Dijual',
      beds: 5,
      baths: 4,
      area: '450 m²',
    },
    {
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      title: 'Villa Premium Bali',
      location: 'Seminyak, Bali',
      price: 'Rp 12 Miliar',
      type: 'Dijual',
      beds: 6,
      baths: 5,
      area: '800 m²',
    },
    {
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
      title: 'Apartemen Sudirman Central',
      location: 'Sudirman, Jakarta',
      price: 'Rp 3.2 Miliar',
      type: 'Dijual',
      beds: 3,
      baths: 2,
      area: '180 m²',
    },
    {
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop',
      title: 'Rumah Modern Bandung',
      location: 'Dago, Bandung',
      price: 'Rp 4.8 Miliar',
      type: 'Dijual',
      beds: 4,
      baths: 3,
      area: '350 m²',
    },
    {
      image: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&h=600&fit=crop',
      title: 'Townhouse Premium BSD',
      location: 'BSD City, Tangerang',
      price: 'Rp 2.1 Miliar',
      type: 'Dijual',
      beds: 3,
      baths: 2,
      area: '200 m²',
    },
    {
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop',
      title: 'Rumah Strategis Surabaya',
      location: 'Citraland, Surabaya',
      price: 'Rp 5.5 Miliar',
      type: 'Dijual',
      beds: 5,
      baths: 4,
      area: '400 m²',
    },
  ];

  return (
    <section id="properti" className="py-20 bg-white md:py-32">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <span className="text-sm font-semibold tracking-wider uppercase text-brighton-gold">Properti Unggulan</span>
          <h2 className="mt-4 mb-6 text-3xl font-bold md:text-4xl lg:text-5xl text-brighton-dark">
            Temukan Properti <span className="text-brighton-gold">Impian</span> Anda
          </h2>
          <p className="text-lg text-gray-600">
            Koleksi properti premium pilihan dari seluruh Indonesia, dipilih khusus untuk Anda.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((property, index) => (
            <div
              key={index}
              className="overflow-hidden transition-all duration-500 bg-white border border-gray-100 shadow-lg group rounded-2xl hover:shadow-2xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="object-cover w-full h-64 transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-1 text-sm font-semibold rounded-full bg-brighton-yellow text-brighton-dark">
                    {property.type}
                  </span>
                </div>
                <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-t from-black/50 to-transparent group-hover:opacity-100" />
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-bold transition-colors text-brighton-dark group-hover:text-brighton-gold">
                  {property.title}
                </h3>
                <div className="flex items-center mb-4 text-gray-500">
                  <LocationIcon />
                  <span className="ml-1 text-sm">{property.location}</span>
                </div>
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                  <span>🛏️ {property.beds}</span>
                  <span>🚿 {property.baths}</span>
                  <span>📐 {property.area}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-brighton-gold">{property.price}</span>
                  <button className="px-4 py-2 text-sm font-semibold text-white transition-colors rounded-full bg-brighton-dark hover:bg-brighton-gold">
                    Lihat Detail
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 text-lg font-bold transition-all duration-300 rounded-full bg-brighton-yellow text-brighton-dark hover:bg-yellow-400 hover:scale-105"
          >
            Lihat Semua Properti
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

// Network Section
const Network = () => {
  const cities = [
    'Jakarta', 'Surabaya', 'Bandung', 'Medan', 'Semarang', 'Makassar',
    'Palembang', 'Tangerang', 'Depok', 'Bekasi', 'Bogor', 'Bali',
    'Yogyakarta', 'Malang', 'Batam', 'Balikpapan', 'Banjarmasin', 'Pontianak',
    'Manado', 'Pekanbaru', 'Padang', 'Jambi', 'Lampung', 'Solo',
    'Cirebon', 'Samarinda', 'Dan Lainnya...'
  ];

  return (
    <section id="jaringan" className="py-20 md:py-32 bg-brighton-light">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Content */}
          <div>
            <span className="text-sm font-semibold tracking-wider uppercase text-brighton-gold">Jaringan Kami</span>
            <h2 className="mt-4 mb-6 text-3xl font-bold md:text-4xl lg:text-5xl text-brighton-dark">
              Hadir di <span className="text-brighton-gold">Seluruh Indonesia</span>
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-gray-600">
              Dengan jaringan yang luas, Brighton Real Estate siap melayani kebutuhan properti Anda 
              di mana pun Anda berada. Tim profesional kami tersebar di berbagai kota besar di Indonesia.
            </p>

            {/* Large Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="p-6 text-center bg-white shadow-lg rounded-2xl">
                <div className="text-5xl font-bold md:text-6xl text-brighton-gold">75+</div>
                <div className="mt-2 text-gray-600">Cabang</div>
              </div>
              <div className="p-6 text-center bg-white shadow-lg rounded-2xl">
                <div className="text-5xl font-bold md:text-6xl text-brighton-gold">27+</div>
                <div className="mt-2 text-gray-600">Kota</div>
              </div>
            </div>

            <a
              href="#kontak"
              className="inline-flex items-center gap-2 px-8 py-4 font-bold text-white transition-all duration-300 rounded-full bg-brighton-dark hover:bg-brighton-gold"
            >
              Temukan Cabang Terdekat
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Cities Map Visualization */}
          <div className="relative">
            <div className="p-8 bg-gradient-to-br from-brighton-dark to-brighton-gray rounded-3xl md:p-12">
              <h3 className="mb-6 text-xl font-bold text-white">Kota-Kota Kami</h3>
              <div className="flex flex-wrap gap-2">
                {cities.map((city, index) => (
                  <span
                    key={index}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 cursor-pointer ${
                      index < 6
                        ? 'bg-brighton-yellow text-brighton-dark'
                        : 'bg-white/10 text-white hover:bg-brighton-yellow/20 hover:text-brighton-yellow'
                    }`}
                  >
                    {city}
                  </span>
                ))}
              </div>

              {/* Decorative Map Lines */}
              <div className="absolute w-full h-full -translate-x-1/2 -translate-y-1/2 pointer-events-none top-1/2 left-1/2 opacity-10">
                <svg viewBox="0 0 400 300" className="w-full h-full">
                  <path d="M50,150 Q200,50 350,150" stroke="#FFD700" fill="none" strokeWidth="2" strokeDasharray="5,5" />
                  <path d="M50,200 Q200,100 350,200" stroke="#FFD700" fill="none" strokeWidth="2" strokeDasharray="5,5" />
                  <circle cx="100" cy="100" r="5" fill="#FFD700" />
                  <circle cx="200" cy="80" r="5" fill="#FFD700" />
                  <circle cx="300" cy="120" r="5" fill="#FFD700" />
                  <circle cx="150" cy="180" r="5" fill="#FFD700" />
                  <circle cx="250" cy="160" r="5" fill="#FFD700" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTA = () => {
  return (
    <section id="kontak" className="relative py-20 overflow-hidden md:py-32 bg-gradient-to-r from-brighton-yellow to-brighton-gold">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231a1a1a' fill-opacity='0.4'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 max-w-4xl px-4 mx-auto text-center sm:px-6 lg:px-8">
        <h2 className="mb-6 text-3xl font-bold md:text-4xl lg:text-5xl text-brighton-dark">
          Wujudkan Mimpi Properti Anda Sekarang
        </h2>
        <p className="max-w-2xl mx-auto mb-10 text-lg text-brighton-dark/80 md:text-xl">
          Konsultasikan kebutuhan properti Anda dengan agen profesional kami. 
          Gratis, tanpa komitmen.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://wa.me/628123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 text-lg font-bold text-white transition-all duration-300 rounded-full shadow-xl group bg-brighton-dark hover:bg-black hover:scale-105"
          >
            <WhatsAppIcon />
            Chat via WhatsApp
          </a>
          <a
            href="https://linktr.ee/MimpiJadiNyata"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 text-lg font-bold transition-all duration-300 bg-white rounded-full group text-brighton-dark hover:bg-gray-100"
          >
            <LinkIcon />
            Linktree Kami
          </a>
        </div>

        {/* Social Proof */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-12">
          <a
            href="https://instagram.com/brighton.realestate"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-opacity text-brighton-dark hover:opacity-80"
          >
            <InstagramIcon />
            <span className="font-semibold">@brighton.realestate</span>
          </a>
          <span className="hidden text-brighton-dark/50 sm:block">•</span>
          <span className="font-medium text-brighton-dark">95K+ Followers</span>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  const footerLinks = {
    layanan: [
      { label: 'Jual Beli Properti', href: '#' },
      { label: 'KPR & Pembiayaan', href: '#' },
      { label: 'Property Checking', href: '#' },
      { label: 'Proyek Internasional', href: '#' },
    ],
    perusahaan: [
      { label: 'Tentang Kami', href: '#tentang' },
      { label: 'Karir', href: '#' },
      { label: 'Mitra Agen', href: '#' },
      { label: 'Hubungi Kami', href: '#kontak' },
    ],
    sosial: [
      { label: '@brighton.realestate', href: 'https://instagram.com/brighton.realestate', icon: <InstagramIcon /> },
      { label: '@lspbrighton', href: 'https://instagram.com/lspbrighton', icon: <InstagramIcon /> },
      { label: '@hi.fastloan', href: 'https://instagram.com/hi.fastloan', icon: <InstagramIcon /> },
      { label: '@rumahbrightton', href: 'https://instagram.com/rumahbrightton', icon: <InstagramIcon /> },
    ],
  };

  return (
    <footer className="text-white bg-brighton-dark">
      <div className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center mb-6 space-x-3">
              <div className="flex items-center justify-center w-12 h-12 bg-brighton-yellow rounded-xl">
                <span className="text-2xl font-bold text-brighton-dark">B</span>
              </div>
              <span className="text-xl font-bold">Brighton Real Estate</span>
            </a>
            <p className="mb-6 text-gray-400">
              Mimpi Jadi Nyata — Jaringan agen properti terpercaya #1 di Indonesia.
            </p>
            <a
              href="https://linktr.ee/MimpiJadiNyata"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors text-brighton-yellow hover:text-yellow-400"
            >
              <LinkIcon />
              linktr.ee/MimpiJadiNyata
            </a>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="mb-6 text-lg font-bold">Layanan</h4>
            <ul className="space-y-3">
              {footerLinks.layanan.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 transition-colors hover:text-brighton-yellow">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Perusahaan */}
          <div>
            <h4 className="mb-6 text-lg font-bold">Perusahaan</h4>
            <ul className="space-y-3">
              {footerLinks.perusahaan.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 transition-colors hover:text-brighton-yellow">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sosial Media */}
          <div>
            <h4 className="mb-6 text-lg font-bold">Ikuti Kami</h4>
            <ul className="space-y-3">
              {footerLinks.sosial.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 transition-colors hover:text-brighton-yellow"
                  >
                    {link.icon}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 mt-12 border-t border-gray-800 md:flex-row">
          <p className="text-sm text-gray-500">
            © 2024 Brighton Real Estate. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="transition-colors hover:text-brighton-yellow">Kebijakan Privasi</a>
            <a href="#" className="transition-colors hover:text-brighton-yellow">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
export function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChoose />
      <Properties />
      <Network />
      <CTA />
      <Footer />
    </div>
  );
}
