import React, { useEffect, useState } from "react";
const logo2 = new URL("../imports/logo2.png", import.meta.url).href;
const logo3 = new URL("../imports/logo3.png", import.meta.url).href;
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  Wrench,
  Truck,
  Car,
  Settings,
  CheckCircle,
  Star,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Building2,
  ThumbsUp,
  ArrowRight,
  Plus,
  Minus,
} from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1651084296894-105edab05b26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvJTIwZ2xhc3MlMjByZXBhaXIlMjB3aW5kc2hpZWxkJTIwbWVjaGFuaWN8ZW58MXx8fHwxNzc5NzY4OTk5fDA&ixlib=rb-4.1.0&q=80&w=1080";
const CRACKED_IMG =
  "https://images.unsplash.com/photo-1441804238730-210ce1c2cc00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFja2VkJTIwd2luZHNoaWVsZCUyMGJyb2tlbiUyMGNhciUyMHdpbmRvd3xlbnwxfHx8fDE3Nzk3Njg5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080";
const INSTALL_IMG =
  "https://images.unsplash.com/photo-1708805282706-f44730b7e527?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjB3aW5kb3clMjB0aW50aW5nJTIwaW5zdGFsbGF0aW9ufGVufDF8fHx8MTc3OTc2OTAwM3ww&ixlib=rb-4.1.0&q=80&w=1080";

const HERO_IMAGES = [
  {
    src: HERO_IMG,
    alt: "Mechanic replacing windshield",
  },
  {
    src: CRACKED_IMG,
    alt: "Cracked windshield repair",
  },
  {
    src: INSTALL_IMG,
    alt: "Auto glass installation",
  },
  {
    src: CRACKED_IMG,
    alt: "Mobile auto glass service",
  },
];

const SERVICES = [
  {
    icon: <Shield className="w-10 h-10" />,
    title: "Insurance Claim",
    desc: "Ask Arnold Glass USA how we can help you with your deductible. We save you the headache and step you through the insurance claims process.",
  },
  {
    icon: <Wrench className="w-10 h-10" />,
    title: "Windshield Repair",
    desc: "If the crack is small we can fix it. We offer the most advanced windshield repair system in the industry. Please call us today.",
  },
  {
    icon: <Car className="w-10 h-10" />,
    title: "Auto Glass Replacement",
    desc: "Arnold Glass USA has specialized in auto glass and windshield replacement for over 10 years. Bringing the best glass facility.",
  },
  {
    icon: <Truck className="w-10 h-10" />,
    title: "Mobile Service",
    desc: "Whether you're at home or work Arnold Glass USA can repair or replace your windshield. We offer Mobile Service in Louisville and ST Louis.",
  },
  {
    icon: <Settings className="w-10 h-10" />,
    title: "ADAS Calibration",
    desc: "ADAS operate, among other things, using a camera located on the windshield. It's important to have your camera recalibrated.",
  },
  {
    icon: <Building2 className="w-10 h-10" />,
    title: "Commercial Auto Glass",
    desc: "Arnold Glass USA provides auto glass replacement services for commercial vehicles. Call us to get a quick quote.",
  },
];

const BRANDS = [
  "Toyota",
  "Ford",
  "Chevrolet",
  "Honda",
  "Nissan",
  "Jeep",
  "Subaru",
  "Ram",
  "GMC",
  "Hyundai",
  "Kia",
  "Lexus",
  "Mercedes-Benz",
  "BMW",
  "Audi",
  "Volkswagen",
];

const REVIEWS = [
  {
    name: "Sullivan Sayles",
    time: "2 months ago",
    text: "Great experience from start to finish! My mom needed her driver side front window replaced, and they made the process so easy. The glass actually came in earlier...",
  },
  {
    name: "Tania Joiner",
    time: "3 months ago",
    text: "I highly recommend this place. Busted window and they fixed it the next morning so quickly! We were in and out and I'm grateful for their business and courtesy...",
  },
  {
    name: "Darrin Lasley",
    time: "4 months ago",
    text: "Great experience from call to doing a great job replacing my window. Fast and professional. Definitely will be my place for car window replacement.",
  },
];

const FAQS = [
  "I have a minor crack in my windshield. Should I repair my windshield now?",
  "If I make a claim, how will it impact my premium?",
  "What is the cost of repairing a windshield chip at your premises?",
  "I am not able to figure out if my car windshield needs repair or replacement. What should I do?",
  "How much time does windshield repair take?",
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, []);

  const handlePrevHero = () =>
    setHeroIndex((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);

  const handleNextHero = () =>
    setHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
      {/* Top Bar - Contact Info */}
      <div className="hidden md:flex justify-between items-center px-8 py-2 bg-red-900 text-red-100 text-sm">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <Clock size={14} className="text-yellow-400" />{" "}
            Monday - Friday : 8am to 5pm
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={14} className="text-yellow-400" />{" "}
            Louisville, KY
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="mailto:info@arnoldglassusa.com"
            className="flex items-center gap-2 hover:text-white transition"
          >
            <Mail size={14} className="text-yellow-400" />{" "}
            info@arnoldglassusa.com
          </a>
          <a
            href="tel:5023892774"
            className="flex items-center gap-2 hover:text-white transition font-bold"
          >
            <Phone size={14} className="text-yellow-400" />{" "}
            502-299-2774
          </a>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white sticky top-0 z-50 shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-18">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <a href="#" className="block">
                <img
                  src={logo3}
                  alt="Arnold Auto Glass USA"
                  className="h-14 w-auto object-contain"
                />
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a
                href="#"
                className="text-red-900 font-bold border-b-2 border-yellow-400 pb-1"
              >
                Home
              </a>
              <a
                href="#"
                className="text-slate-600 hover:text-red-900 font-medium transition"
              >
                About Us
              </a>
              <a
                href="#"
                className="text-slate-600 hover:text-red-900 font-medium transition"
              >
                Services
              </a>
              <a
                href="#"
                className="text-slate-600 hover:text-red-900 font-medium transition"
              >
                Insurance
              </a>
              <a
                href="#"
                className="text-slate-600 hover:text-red-900 font-medium transition"
              >
                Contact
              </a>
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-red-950 font-black px-6 py-3 rounded-md shadow-sm transition-transform hover:-translate-y-0.5 flex items-center gap-2">
                GET A QUOTE <ArrowRight size={18} />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() =>
                  setMobileMenuOpen(!mobileMenuOpen)
                }
                className="text-red-950 p-2 focus:outline-none"
              >
                {mobileMenuOpen ? (
                  <X size={28} />
                ) : (
                  <Menu size={28} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a
                href="#"
                className="block px-3 py-3 text-red-950 font-bold bg-slate-50 rounded-md"
              >
                Home
              </a>
              <a
                href="#"
                className="block px-3 py-3 text-slate-600 font-medium hover:bg-slate-50 rounded-md"
              >
                About Us
              </a>
              <a
                href="#"
                className="block px-3 py-3 text-slate-600 font-medium hover:bg-slate-50 rounded-md"
              >
                Services
              </a>
              <a
                href="#"
                className="block px-3 py-3 text-slate-600 font-medium hover:bg-slate-50 rounded-md"
              >
                Contact
              </a>
              <button className="mt-4 w-full bg-yellow-400 text-red-950 font-bold px-6 py-3 rounded-md flex items-center justify-center gap-2">
                GET A QUOTE <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-red-950 py-16 lg:py-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-red-900 rounded-l-full opacity-20 translate-x-1/3 -translate-y-1/4 blur-3xl"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="w-full lg:w-1/2 space-y-8 text-center lg:text-left">
                <div className="inline-block bg-red-900/50 border border-red-800 text-yellow-400 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase">
                  100% FREE MOBILE SERVICE
                </div>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1]">
                  Auto Glass <br />
                  <span className="text-yellow-400">
                    Replacement &
                  </span>{" "}
                  <br />
                  Windshield Repair
                </h2>
                <p className="text-lg sm:text-xl text-red-100 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Arnold Glass USA Specializes in auto glass and windshield replacement and chip repairs. We have been providing service in Louisville and surrounding areas, bringing the best glass facility by continuing to be the number 1 choice of customers.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                  <button className="w-full sm:w-auto bg-yellow-400 hover:bg-yellow-500 text-red-950 font-black px-8 py-4 rounded-lg shadow-lg transition-transform hover:-translate-y-1 text-lg">
                    GET A QUOTE
                  </button>
                  <div className="flex items-center gap-2 text-white font-medium">
                    <div className="w-12 h-12 rounded-full bg-red-800 flex items-center justify-center">
                      <Phone
                        className="text-yellow-400"
                        size={20}
                      />
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-red-200">
                        Call for an estimate
                      </p>
                      <p className="text-lg">502-299-2774</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2 relative">
                <div className="absolute -inset-4 bg-yellow-400 rounded-2xl rotate-3 opacity-20"></div>
                <div className="absolute -inset-4 bg-red-500 rounded-2xl -rotate-3 opacity-20"></div>
                <div className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-white">
                  <div
                    className="flex transition-transform duration-700 ease-out"
                    style={{ transform: `translateX(-${heroIndex * 100}%)` }}
                  >
                    {HERO_IMAGES.map((image, idx) => (
                      <img
                        key={idx}
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-[400px] lg:h-[550px] object-cover flex-shrink-0"
                      />
                    ))}
                  </div>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                    {HERO_IMAGES.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setHeroIndex(idx)}
                        className={`w-3 h-3 rounded-full transition ${heroIndex === idx
                          ? "bg-yellow-400"
                          : "bg-white/70 hover:bg-white"
                          }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl flex items-center gap-4 border-l-4 border-yellow-400 hidden sm:flex">
                  <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center">
                    <Star className="text-yellow-400 fill-yellow-400 w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-red-950">
                      4.9/5
                    </p>
                    <p className="text-sm text-slate-500 font-medium">
                      Based on 398+ Reviews
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h3 className="text-yellow-500 font-bold tracking-widest uppercase mb-2">
                What We Do
              </h3>
              <h2 className="text-4xl font-black text-red-950 mb-6">
                Premium Auto Glass Services
              </h2>
              <div className="w-24 h-1.5 bg-yellow-400 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES.map((service, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-yellow-400 hover:bg-white hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
                >
                  <div className="w-16 h-16 rounded-xl bg-white text-yellow-400 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-yellow-400 group-hover:text-red-950 transition-all duration-300 shadow-md">
                    {service.icon}
                  </div>
                  <h4 className="text-2xl font-bold text-red-950 mb-4">
                    {service.title}
                  </h4>
                  <p className="text-slate-600 mb-6 flex-grow leading-relaxed">
                    {service.desc}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center font-bold text-[#162556] hover:text-[#162556]"
                  >
                    Learn More{" "}
                    <ChevronRight
                      size={18}
                      className="ml-1 group-hover:translate-x-1 transition-transform"
                    />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Info Split Section (Why Choose Us / Guarantee) */}
        <section className="py-24 bg-red-950 text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="w-full lg:w-1/2 order-2 lg:order-1 relative">
                <div className="grid grid-cols-2 gap-4">
                  <img
                    src={CRACKED_IMG}
                    alt="Cracked Windshield"
                    className="rounded-xl h-64 w-full object-cover shadow-lg"
                  />
                  <img
                    src={INSTALL_IMG}
                    alt="Window installation"
                    className="rounded-xl h-64 w-full object-cover shadow-lg mt-8"
                  />
                </div>
                {/* Decorative element */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center border-8 border-red-950 z-10">
                  <Shield className="text-red-950 w-10 h-10" />
                </div>
              </div>

              <div className="w-full lg:w-1/2 order-1 lg:order-2 space-y-8">
                <div>
                  <h3 className="text-yellow-400 font-bold tracking-widest uppercase mb-2">
                    Our Guarantee
                  </h3>
                  <h2 className="text-4xl font-black mb-6">
                    Why Choose Arnold Auto Glass?
                  </h2>
                  <p className="text-red-100 text-lg leading-relaxed mb-8">
                    We deal with all insurance companies and use
                    only top quality tested materials. Your
                    safety is our priority, which is why we
                    offer a lifetime warranty against leaks or
                    air noises.
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Certified Technicians",
                    "Same Day Repair",
                    "100% Free Mobile Services",
                    "Lifetime Warranty",
                    "We Handle Insurance",
                    "Top Quality Materials",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 bg-red-900/50 p-3 rounded-lg border border-red-800"
                    >
                      <CheckCircle className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                      <span className="font-medium text-red-50">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <button className="bg-white text-red-950 hover:bg-slate-100 font-black px-8 py-4 rounded-lg shadow-lg transition-transform hover:-translate-y-1">
                  View Service Details
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Steps Timeline */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-red-950 mb-4">
                4 Simple Steps to Safety
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Getting your auto glass repaired or replaced
                doesn't have to be a hassle. Follow our simple
                process.
              </p>
            </div>

            <div className="relative">
              {/* Connecting line (Desktop only) */}
<div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-red-200 z-0"></div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                {[
                  {
                    icon: <Phone />,
                    title: "Contact Us",
                    desc: "Call or email us for a free quote. We carry parts for all makes & models.",
                  },
                  {
                    icon: <Mail />,
                    title: "Get Quoted",
                    desc: "We deal directly with suppliers to provide the best prices and OEM glass.",
                  },
                  {
                    icon: <Wrench />,
                    title: "Replacement",
                    desc: "We provide and install original manufacturer quality or better auto glass.",
                  },
                  {
                    icon: <ThumbsUp />,
                    title: "Feedback",
                    desc: "Let us know how we did so we can continue to improve our experience.",
                  },
                ].map((step, idx) => (
                  <div
                    key={idx}
                    className="relative flex flex-col items-center text-center"
                  >
                    <div className="w-24 h-24 bg-white border-4 border-yellow-400 rounded-full flex items-center justify-center text-red-950 mb-6 shadow-xl relative group">
                      <div className="absolute inset-0 rounded-full bg-yellow-400 scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></div>
                      <div className="group-hover:text-white transition-colors duration-300">
                        {React.cloneElement(
                          step.icon as React.ReactElement<any, any>,
                          { size: 36 },
                        )}
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-950 text-white rounded-full flex items-center justify-center font-bold text-sm border-2 border-white">
                        {idx + 1}
                      </div>
                    </div>
                    <h4 className="text-xl font-bold text-red-950 mb-3">
                      {step.title}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Brands Ticker (Static Version) */}
        <section className="py-12 bg-white border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h4 className="text-center text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">
              Trusted by Drivers of All Major Brands
            </h4>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
              {BRANDS.map((brand, i) => (
                <span
                  key={i}
                  className="text-lg font-black text-slate-300 uppercase tracking-wider hover:text-red-900 transition-colors cursor-default"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-red-50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h3 className="text-yellow-500 font-bold tracking-widest uppercase mb-2">
                  Customer Reviews
                </h3>
                <h2 className="text-4xl font-black text-red-950">
                  What Our Clients Say
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black text-red-950">
                  4.9/5
                </span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <span className="text-slate-500 ml-2 font-medium">
                  on Google
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {REVIEWS.map((review, i) => (
                <div
                  key={i}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow"
                >
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-slate-700 italic mb-8 leading-relaxed">
                    "{review.text}"
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-12 h-12 bg-red-100 text-red-900 rounded-full flex items-center justify-center font-bold text-xl">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h5 className="font-bold text-red-950">
                        {review.name}
                      </h5>
                      <p className="text-sm text-slate-500">
                        {review.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-16">
              <div className="w-full lg:w-1/3">
                <h3 className="text-yellow-500 font-bold tracking-widest uppercase mb-2">
                  Common Questions
                </h3>
                <h2 className="text-4xl font-black text-red-950 mb-6">
                  Frequently Asked Questions
                </h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Many people tend to drive with a damaged
                  windshield just to save a few bucks or due to
                  lack of time. But, are the money or time more
                  important than your safety?
                </p>
                <div className="bg-red-950 rounded-xl p-8 text-white">
                  <h4 className="text-xl font-bold mb-2">
                    Still have questions?
                  </h4>
                  <p className="text-red-200 mb-6">
                    Can't find the answer you're looking for?
                    Please chat to our friendly team.
                  </p>
                  <button className="bg-yellow-400 text-red-950 font-bold px-6 py-3 rounded-md w-full hover:bg-yellow-500 transition-colors">
                    Contact Support
                  </button>
                </div>
              </div>

              <div className="w-full lg:w-2/3 space-y-4">
                {FAQS.map((faq, i) => (
                  <div
                    key={i}
                    className={`border rounded-xl transition-all ${openFaq === i ? "border-red-950 shadow-md bg-white" : "border-slate-200 bg-slate-50 hover:border-red-300"}`}
                  >
                    <button
                      onClick={() =>
                        setOpenFaq(openFaq === i ? null : i)
                      }
                      className="w-full flex items-center justify-between p-6 text-left"
                    >
                      <span
                        className={`font-bold text-lg pr-4 ${openFaq === i ? "text-red-950" : "text-slate-700"}`}
                      >
                        {faq}
                      </span>
                      <span
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openFaq === i ? "bg-red-950 text-white" : "bg-white text-red-900 border border-slate-200"}`}
                      >
                        {openFaq === i ? (
                          <Minus size={16} />
                        ) : (
                          <Plus size={16} />
                        )}
                      </span>
                    </button>
                    {openFaq === i && (
                      <div className="px-6 pb-6 pt-2 text-slate-600 leading-relaxed">
                        This is a placeholder answer for the
                        frequently asked question. Our certified
                        technicians can evaluate your specific
                        situation and provide the best
                        recommendation. Please contact us for
                        more details!
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-red-950 pt-20 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-4 border-b border-red-900 pb-8">
            {/* Brand Col */}
            <div className="lg:col-span-1">
              <div className="text-3xl font-black italic tracking-tight text-white mb-6">
                <img
                  src={logo2}
                  alt="Auto Glass"
                  className="h-16 w-auto object-contain"
                />
              </div>
              <p className="text-red-200 leading-relaxed mb-6">
                Your trusted partner for professional auto glass
                repair and replacement in Louisville and St.
                Louis.
              </p>
              <div className="flex gap-4">
                {/* Social Placeholders */}
                <div className="w-10 h-10 rounded-full bg-red-900 flex items-center justify-center text-white hover:bg-yellow-400 hover:text-red-950 transition-colors cursor-pointer">
                  <span className="font-bold text-sm">FB</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-red-900 flex items-center justify-center text-white hover:bg-yellow-400 hover:text-red-950 transition-colors cursor-pointer">
                  <span className="font-bold text-sm">IG</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <span className="w-4 h-1 bg-yellow-400 rounded-full"></span>{" "}
                Quick Links
              </h4>
              <ul className="space-y-3 text-red-200">
                <li>
                  <a
                    href="#"
                    className="hover:text-yellow-400 transition-colors flex items-center gap-2"
                  >
                    <ChevronRight size={14} /> Home
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-yellow-400 transition-colors flex items-center gap-2"
                  >
                    <ChevronRight size={14} /> About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-yellow-400 transition-colors flex items-center gap-2"
                  >
                    <ChevronRight size={14} /> Insurance Claim
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-yellow-400 transition-colors flex items-center gap-2"
                  >
                    <ChevronRight size={14} /> Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-yellow-400 transition-colors flex items-center gap-2"
                  >
                    <ChevronRight size={14} /> Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <span className="w-4 h-1 bg-yellow-400 rounded-full"></span>{" "}
                Our Services
              </h4>
              <ul className="space-y-3 text-red-200">
                <li>
                  <a
                    href="#"
                    className="hover:text-yellow-400 transition-colors flex items-center gap-2"
                  >
                    <ChevronRight size={14} /> Windshield Repair
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-yellow-400 transition-colors flex items-center gap-2"
                  >
                    <ChevronRight size={14} /> Auto Glass
                    Replacement
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-yellow-400 transition-colors flex items-center gap-2"
                  >
                    <ChevronRight size={14} /> Mobile Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-yellow-400 transition-colors flex items-center gap-2"
                  >
                    <ChevronRight size={14} /> ADAS Calibration
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-yellow-400 transition-colors flex items-center gap-2"
                  >
                    <ChevronRight size={14} /> Commercial Glass
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <span className="w-4 h-1 bg-yellow-400 rounded-full"></span>{" "}
                Contact Info
              </h4>
              <ul className="space-y-6 text-red-200">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-900/50 flex items-center justify-center flex-shrink-0 text-yellow-400">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-white mb-1">
                      Location
                    </p>
                    <p className="text-sm">
                      9260 STORAGE WAY, LOUISVILLE, KY, 40291. Louisville, KY
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-900/50 flex items-center justify-center flex-shrink-0 text-yellow-400">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-white mb-1">
                      Phone
                    </p>
                    <p className="text-sm">502-299-2774</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-900/50 flex items-center justify-center flex-shrink-0 text-yellow-400">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-white mb-1">
                      Email
                    </p>
                    <p className="text-sm">
                      info@arnoldglassusa.com
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-0 text-white text-[11px] py-0">
            <span className="leading-none m-0">
              Copyright © 2008-2026 All Rights Reserved by Arnold Auto Glass.
            </span>
            <a href="https://crexed.com" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors leading-none m-0">
              Designed By Crexed
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}