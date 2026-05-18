import { Link } from "react-router-dom";

import {
    MapPin,
    Phone,
    ExternalLink,
    Award,
    Users,
    ShieldCheck,
    Zap,
    ArrowRight,
} from "lucide-react";

import { motion } from "framer-motion";

const values = [
    {
        icon: ShieldCheck,
        title: "100% Genuine",
        desc: "Authentic cameras, lenses and accessories sourced directly from trusted distributors.",
    },
    {
        icon: Award,
        title: "Expert Advice",
        desc: "We use the gear ourselves — get recommendations from creators who understand production.",
    },
    {
        icon: Users,
        title: "Community First",
        desc: "Trusted by photographers, filmmakers and creators across Nairobi and beyond.",
    },
    {
        icon: Zap,
        title: "Fast Service",
        desc: "Quick responses, fast availability checks and same-day Nairobi delivery options.",
    },
];

const brands = [
    { name: "Canon", cat: "cameras" },
    { name: "Sony", cat: "cameras" },
    { name: "Nikon", cat: "cameras" },
    { name: "DJI", cat: "drones" },
    { name: "Sigma", cat: "lenses" },
    { name: "Tamron", cat: "lenses" },
    { name: "RØDE", cat: "audio" },
    { name: "Sennheiser", cat: "audio" },
    { name: "Godox", cat: "lighting" },
    { name: "SmallRig", cat: "accessories" },
    { name: "Zhiyun", cat: "stabilizers" },
    { name: "SanDisk", cat: "storage" },
];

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

export default function About() {
    return (
        <div className="bg-[radial-gradient(circle_at_top,#eef2ff,white_40%)] overflow-hidden">
            {/* HERO */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-black" />

                <div className="absolute inset-0 opacity-10">
                    <img
                        src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1600&q=80"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gray-500/10 blur-3xl rounded-full" />

                <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-28 text-center">
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                    >
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.3em] mb-6">
                            About ChrisHD
                        </p>

                        <h1 className="font-display text-5xl md:text-7xl font-black tracking-tight text-white leading-[1.02]">
                            Nairobi’s Home
                            <br />
                            for Creators
                        </h1>

                        <p className="mt-8 text-lg md:text-xl text-gray-400 leading-8 max-w-3xl mx-auto">
                            ChrisHD supplies premium cameras,
                            drones, lenses, microphones and
                            filmmaking equipment for photographers,
                            videographers and content creators across
                            Kenya.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* STORY */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        {/* LEFT */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                        >
                            <p className="text-gray-600 text-xs font-bold uppercase tracking-[0.3em] mb-5">
                                Our Story
                            </p>

                            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-gray-950 leading-tight">
                                Built by creators,
                                <br />
                                for creators.
                            </h2>

                            <div className="space-y-6 mt-8 text-gray-600 leading-8 text-lg">
                                <p>
                                    ChrisHD began with a simple
                                    vision — to create a premium gear
                                    destination for Nairobi’s growing
                                    creative industry.
                                </p>

                                <p>
                                    Instead of generic electronics
                                    shops, we wanted photographers,
                                    filmmakers and content creators
                                    to have access to specialized
                                    equipment and real expert advice.
                                </p>

                                <p>
                                    Today we stock industry-leading
                                    brands including Canon, Sony,
                                    Nikon, DJI, RØDE, Sigma, Godox
                                    and more — all carefully selected
                                    for professionals and enthusiasts
                                    alike.
                                </p>

                                <p>
                                    Visit us at
                                    <span className="font-semibold text-gray-900">
                                        {" "}
                                        Jamia Mall, Shop G119
                                    </span>{" "}
                                    in Nairobi or contact us on
                                    WhatsApp for availability and
                                    pricing.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-4 mt-10">
                                <a
                                    href="https://wa.me/254710240366"
                                    target="_blank"
                                    rel="noopener noreferrer"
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
                                    Chat on WhatsApp
                                    <ArrowRight size={18} />
                                </a>

                                <a
                                    href="tel:+254710240366"
                                    className="
                                    inline-flex items-center gap-2
                                    px-7 py-4 rounded-2xl
                                    border border-gray-200
                                    bg-white/80 backdrop-blur-xl
                                    text-gray-800 font-semibold
                                    hover:bg-white
                                    transition-all duration-300
                                "
                                >
                                    <Phone size={18} />
                                    Call Us
                                </a>
                            </div>
                        </motion.div>

                        {/* RIGHT */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="rounded-[32px] overflow-hidden border border-white/30 shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1516724562728-afc824a36e84?w=1000&q=80"
                                    alt="Camera Gear"
                                    className="w-full aspect-[4/3] object-cover"
                                />
                            </div>

                            {/* Floating card */}
                            <div className="absolute -bottom-8 -left-8 bg-white/80 backdrop-blur-2xl border border-white/40 shadow-2xl rounded-3xl px-8 py-6">
                                <h3 className="text-4xl font-black text-gray-950">
                                    5+
                                </h3>

                                <p className="text-sm text-gray-500 mt-1">
                                    Years Serving Creators
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* VALUES */}
            <section className="py-24 bg-[#fafafa]">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <p className="text-gray-600 text-xs font-bold uppercase tracking-[0.3em] mb-5">
                            Why Choose Us
                        </p>

                        <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-gray-950">
                            What We Stand For
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map(({ icon: Icon, title, desc }) => (
                            <motion.div
                                key={title}
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                                className="
                                bg-white border border-gray-100
                                rounded-[32px] p-8
                                hover:shadow-2xl
                                transition-all duration-500
                            "
                            >
                                <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center mb-6">
                                    <Icon
                                        size={24}
                                        className="text-gray-600"
                                    />
                                </div>

                                <h3 className="font-display text-2xl font-black text-gray-900 mb-4 tracking-tight">
                                    {title}
                                </h3>

                                <p className="text-gray-600 leading-7">
                                    {desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* BRANDS */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <p className="text-gray-600 text-xs font-bold uppercase tracking-[0.3em] mb-5">
                            Brands We Carry
                        </p>

                        <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-gray-950">
                            Trusted by Professionals
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {brands.map((b) => (
                            <Link
                                key={b.name}
                                to={`/services?cat=${b.cat}`}
                                className="
                                group bg-white border border-gray-100
                                rounded-3xl p-8
                                hover:border-gray-200
                                hover:shadow-xl
                                transition-all duration-300
                            "
                            >
                                <h3 className="font-display text-2xl font-black tracking-tight text-gray-900 group-hover:text-gray-600 transition-colors">
                                    {b.name}
                                </h3>

                                <div className="flex items-center gap-1 mt-3 text-sm font-medium text-gray-400 group-hover:text-gray-500 transition-colors">
                                    Browse Products
                                    <ArrowRight size={14} />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CONTACT CTA */}
            <section className="pb-24 px-5 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto relative overflow-hidden rounded-[40px] bg-gray-950">
                    <div className="absolute inset-0 opacity-20">
                        <img
                            src="https://images.unsplash.com/photo-1520390138845-fd2d229dd553?w=1400&q=80"
                            alt=""
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="relative z-10 py-24 px-8 text-center">
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.3em] mb-5">
                            Visit Our Store
                        </p>

                        <h2 className="font-display text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
                            Come Experience
                            <br />
                            The Gear Yourself
                        </h2>

                        <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-8">
                            Stop by Jamia Mall, Shop G119 and
                            explore premium cameras, drones and
                            filmmaking equipment in person.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
                            <a
                                href="https://wa.me/254710240366"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                inline-flex items-center justify-center gap-2
                                px-8 py-4 rounded-2xl
                                bg-green-500 hover:bg-green-600
                                text-white font-bold
                                transition-all duration-300
                                hover:-translate-y-1
                            "
                            >
                                Chat on WhatsApp
                            </a>

                            <a
                                href="tel:+254710240366"
                                className="
                                inline-flex items-center justify-center gap-2
                                px-8 py-4 rounded-2xl
                                border border-white/20
                                bg-white/5 backdrop-blur-xl
                                text-white font-semibold
                                hover:bg-white/10
                                transition-all duration-300
                            "
                            >
                                <Phone size={18} />
                                +254 710 240 366
                            </a>
                        </div>

                        <div className="flex items-center justify-center gap-2 mt-10 text-gray-400">
                            <MapPin
                                size={16}
                                className="text-gray-400"
                            />

                            Jamia Mall, Shop G119 · Nairobi,
                            Kenya
                        </div>

                        <a
                            href="https://www.tiktok.com/@chriscaptain_hd"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                            inline-flex items-center gap-2
                            mt-6 text-sm text-gray-500
                            hover:text-gray-400
                            transition-colors
                        "
                        >
                            <ExternalLink size={14} />
                            Follow us on TikTok
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}