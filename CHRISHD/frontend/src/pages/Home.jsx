import { Link } from "react-router-dom";
import {
    Camera,
    Plane,
    Mic,
    Package,
    Sun,
    ArrowRight,
    ShieldCheck,
    Truck,
    Headphones,
    Star,
    ChevronRight,
} from "lucide-react";

import { motion } from "framer-motion";

import { PRODUCTS, CATEGORIES } from "../data/products";
import ProductCard from "../components/ProductCard";

const BRANDS = [
    "Canon",
    "Sony",
    "Nikon",
    "DJI",
    "Sigma",
    "RØDE",
    "Godox",
    "Samsung",
];

const FEATURED_IDS = [
    "canon-r6-ii",
    "dji-mini-4-pro",
    "rode-wireless-pro",
    "dji-rs4-pro",
    "sony-zv-e10",
    "sigma-35-f14",
];

const featured = PRODUCTS.filter((p) => FEATURED_IDS.includes(p.id));

const CAT_ICONS = {
    cameras: Camera,
    lenses: Camera,
    drones: Plane,
    audio: Mic,
    accessories: Package,
    lighting: Sun,
    stabilizers: Package,
    storage: Package,
};

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
        },
    },
};

export default function Home() {
    return (
        <div className="bg-[radial-gradient(circle_at_top,#eef2ff,white_40%)] overflow-hidden">
            {/* HERO */}
            <section className="relative min-h-[82vh] flex items-center">
                {/* Background */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1516724562728-afc824a36e84?w=1600&q=80"
                        alt=""
                        className="w-full h-full object-cover opacity-10"
                    />
                </div>

                {/* Glow */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gray-500/10 blur-3xl rounded-full" />

                <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-20 items-center">
                    {/* LEFT */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 border border-gray-200 text-gray-700 text-xs font-semibold tracking-wide mb-8">
                            <span className="w-2 h-2 rounded-full bg-gray-500 animate-pulse" />
                            Nairobi’s Premium Camera Store
                        </div>

                        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-gray-950 leading-[1.02]">
                            Gear Up.
                            <br />
                            <span className="text-gray-500">
                                Shoot Better.
                            </span>
                        </h1>

                        <p className="mt-8 text-lg text-gray-600 leading-8 max-w-xl">
                            Explore premium cameras, drones, lenses,
                            microphones, lighting, stabilizers and filmmaking
                            gear from the world’s top brands.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-10">
                            <Link
                                to="/products"
                                className="
                                inline-flex items-center gap-2
                                px-7 py-4 rounded-2xl
                                bg-gray-500 hover:bg-gray-600
                                text-white font-semibold
                                shadow-lg shadow-gray-500/20
                                transition-all duration-300
                                hover:-translate-y-1
                            "
                            >
                                Shop Products
                                <ArrowRight size={18} />
                            </Link>

                            <a
                                href="https://wa.me/254710240366"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                inline-flex items-center gap-2
                                px-7 py-4 rounded-2xl
                                border border-gray-200
                                bg-white/70 backdrop-blur-xl
                                hover:bg-white
                                text-gray-800 font-semibold
                                transition-all duration-300
                            "
                            >
                                WhatsApp Us
                            </a>
                        </div>

                        {/* STATS */}
                        <div className="flex flex-wrap gap-10 mt-14">
                            <div>
                                <h3 className="text-3xl font-black text-gray-950">
                                    500+
                                </h3>
                                <p className="text-sm text-gray-500 mt-1">
                                    Happy Customers
                                </p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-black text-gray-950">
                                    8+
                                </h3>
                                <p className="text-sm text-gray-500 mt-1">
                                    Premium Brands
                                </p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-black text-gray-950">
                                    5★
                                </h3>
                                <p className="text-sm text-gray-500 mt-1">
                                    Trusted Service
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        transition={{ delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="rounded-[32px] overflow-hidden shadow-2xl border border-white/30 bg-white/30 backdrop-blur-xl">
                            <img
                                src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1000&q=80"
                                alt="Camera gear"
                                className="w-full aspect-[4/3] object-cover"
                            />
                        </div>

                        {/* Floating Card */}
                        <div className="absolute -bottom-8 -left-8 bg-white/80 backdrop-blur-xl border border-white/40 shadow-2xl rounded-3xl p-5">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center">
                                    <Star
                                        size={24}
                                        className="text-gray-500 fill-gray-400"
                                    />
                                </div>

                                <div>
                                    <h3 className="font-black text-2xl text-gray-950">
                                        Trusted
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                        By creators in Kenya
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* TRUST BAR */}
            <section className="py-8 border-y border-gray-100 bg-white/70 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                        {
                            icon: ShieldCheck,
                            title: "Genuine Gear",
                            sub: "100% authentic",
                        },
                        {
                            icon: Headphones,
                            title: "Expert Support",
                            sub: "Real professionals",
                        },
                        {
                            icon: Truck,
                            title: "Fast Delivery",
                            sub: "Countrywide",
                        },
                        {
                            icon: Star,
                            title: "Top Rated",
                            sub: "Trusted by many",
                        },
                    ].map(({ icon: Icon, title, sub }) => (
                        <div key={title} className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center">
                                <Icon size={20} className="text-gray-600" />
                            </div>

                            <div>
                                <h3 className="font-semibold text-gray-900">
                                    {title}
                                </h3>

                                <p className="text-sm text-gray-500">{sub}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CATEGORIES */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="flex items-end justify-between mb-14">
                        <div>
                            <p className="text-gray-600 text-xs font-bold uppercase tracking-[0.25em] mb-3">
                                Categories
                            </p>

                            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-gray-950">
                                Browse Equipment
                            </h2>
                        </div>

                        <Link
                            to="/products"
                            className="hidden md:flex items-center gap-1 text-gray-600 font-semibold hover:gap-2 transition-all"
                        >
                            View All
                            <ChevronRight size={18} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-5">
                        {CATEGORIES.map((cat) => {
                            const Icon = CAT_ICONS[cat.id] || Package;

                            return (
                                <Link
                                    key={cat.id}
                                    to={`/products?cat=${cat.id}`}
                                    className="
                                    group rounded-3xl
                                    bg-white border border-gray-100
                                    p-5 hover:shadow-xl
                                    hover:border-gray-200
                                    transition-all duration-300
                                    text-center
                                "
                                >
                                    <div className="w-14 h-14 mx-auto rounded-2xl bg-gray-50 group-hover:bg-gray-50 flex items-center justify-center transition-colors">
                                        <Icon
                                            size={24}
                                            className="text-gray-600 group-hover:text-gray-600"
                                        />
                                    </div>

                                    <p className="mt-4 text-sm font-medium text-gray-700 group-hover:text-gray-700">
                                        {cat.label}
                                    </p>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FEATURED */}
            <section className="py-24 bg-[#fafafa]">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="flex items-end justify-between mb-14">
                        <div>
                            <p className="text-gray-600 text-xs font-bold uppercase tracking-[0.25em] mb-3">
                                Featured
                            </p>

                            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-gray-950">
                                Top Picks
                            </h2>
                        </div>

                        <Link
                            to="/products"
                            className="hidden md:flex items-center gap-1 text-gray-600 font-semibold hover:gap-2 transition-all"
                        >
                            Shop All
                            <ChevronRight size={18} />
                        </Link>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featured.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </div>
            </section>

            {/* BRANDS */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-gray-400 mb-12">
                        Trusted Brands
                    </p>

                    <div className="flex flex-wrap justify-center gap-5">
                        {BRANDS.map((brand) => (
                            <div
                                key={brand}
                                className="
                                px-8 h-16 rounded-2xl
                                bg-white border border-gray-100
                                shadow-sm flex items-center
                                text-gray-700 font-black text-xl
                                hover:shadow-md transition-all
                            "
                            >
                                {brand}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="pb-24 px-5 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[40px] bg-gray-950">
                    <img
                        src="https://images.unsplash.com/photo-1527430253228-e93688616381?w=1400&q=80"
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover opacity-30"
                    />

                    <div className="relative z-10 max-w-3xl mx-auto text-center py-24 px-8">
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.3em] mb-5">
                            DJI DRONES
                        </p>

                        <h2 className="font-display text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
                            Elevate Your
                            <br />
                            Creative Work
                        </h2>

                        <p className="mt-6 text-lg text-gray-300 leading-8">
                            Explore DJI drones, cinema cameras, lenses,
                            microphones and filmmaking accessories at the best
                            prices in Nairobi.
                        </p>

                        <a
                            href="https://wa.me/254710240366"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                            inline-flex items-center gap-2
                            mt-10 px-8 py-4 rounded-2xl
                            bg-green-500 hover:bg-green-600
                            text-white font-bold
                            transition-all duration-300
                            hover:-translate-y-1
                            shadow-xl
                        "
                        >
                            Enquire on WhatsApp
                            <ArrowRight size={18} />
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}