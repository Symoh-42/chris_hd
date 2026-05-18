import {
    Phone,
    Mail,
    MapPin,
    Clock3,
    ExternalLink,
    Send,
} from "lucide-react";

import { motion } from "framer-motion";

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

export default function Contact() {
    return (
        <div className="bg-[radial-gradient(circle_at_top,#eef2ff,white_40%)] overflow-hidden">
            {/* HERO */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-black" />

                <div className="absolute inset-0 opacity-10">
                    <img
                        src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=80"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gray-500/10 rounded-full blur-3xl" />

                <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-28 text-center">
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                    >
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.3em] mb-5">
                            Contact ChrisHD
                        </p>

                        <h1 className="font-display text-5xl md:text-7xl font-black tracking-tight text-white leading-[1.02]">
                            Let’s Talk
                            <br />
                            About Gear
                        </h1>

                        <p className="mt-8 text-lg md:text-xl text-gray-400 leading-8 max-w-3xl mx-auto">
                            Reach out for product inquiries,
                            availability checks, pricing, or expert
                            recommendations on cameras, drones,
                            lenses and filmmaking gear.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* CONTACT SECTION */}
            <section className="relative z-20 -mt-16 pb-24">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-10">
                        {/* LEFT */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="
                            bg-white/80 backdrop-blur-2xl
                            border border-white/40
                            shadow-2xl
                            rounded-[36px]
                            p-8 md:p-10
                        "
                        >
                            <p className="text-gray-600 text-xs font-bold uppercase tracking-[0.3em] mb-5">
                                Get In Touch
                            </p>

                            <h2 className="font-display text-4xl font-black tracking-tight text-gray-950 leading-tight">
                                We’re Here
                                <br />
                                To Help
                            </h2>

                            <p className="mt-6 text-gray-600 leading-8 text-lg">
                                Whether you’re upgrading your setup,
                                starting content creation or looking
                                for professional filmmaking gear, our
                                team is ready to assist.
                            </p>

                            {/* INFO */}
                            <div className="space-y-5 mt-10">
                                {/* Phone */}
                                <a
                                    href="tel:+254710240366"
                                    className="
                                    flex items-start gap-4
                                    p-5 rounded-3xl
                                    border border-gray-100
                                    hover:border-gray-200
                                    hover:shadow-lg
                                    transition-all duration-300
                                    bg-white
                                "
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center flex-shrink-0">
                                        <Phone
                                            size={22}
                                            className="text-gray-600"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-400 font-medium">
                                            Phone Number
                                        </p>

                                        <h3 className="font-bold text-lg text-gray-900 mt-1">
                                            +254 710 240 366
                                        </h3>
                                    </div>
                                </a>

                                {/* Email */}
                                <a
                                    href="mailto:hello@chrishd.co.ke"
                                    className="
                                    flex items-start gap-4
                                    p-5 rounded-3xl
                                    border border-gray-100
                                    hover:border-gray-200
                                    hover:shadow-lg
                                    transition-all duration-300
                                    bg-white
                                "
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center flex-shrink-0">
                                        <Mail
                                            size={22}
                                            className="text-gray-600"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-400 font-medium">
                                            Email Address
                                        </p>

                                        <h3 className="font-bold text-lg text-gray-900 mt-1">
                                            hello@chrishd.co.ke
                                        </h3>
                                    </div>
                                </a>

                                {/* Address */}
                                <div
                                    className="
                                    flex items-start gap-4
                                    p-5 rounded-3xl
                                    border border-gray-100
                                    bg-white
                                "
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center flex-shrink-0">
                                        <MapPin
                                            size={22}
                                            className="text-gray-600"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-400 font-medium">
                                            Store Location
                                        </p>

                                        <h3 className="font-bold text-lg text-gray-900 mt-1">
                                            Jamia Mall, Shop G119
                                        </h3>

                                        <p className="text-gray-500 mt-1">
                                            Nairobi, Kenya
                                        </p>
                                    </div>
                                </div>

                                {/* Hours */}
                                <div
                                    className="
                                    flex items-start gap-4
                                    p-5 rounded-3xl
                                    border border-gray-100
                                    bg-white
                                "
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center flex-shrink-0">
                                        <Clock3
                                            size={22}
                                            className="text-gray-600"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-400 font-medium">
                                            Opening Hours
                                        </p>

                                        <h3 className="font-bold text-lg text-gray-900 mt-1">
                                            Mon - Sat
                                        </h3>

                                        <p className="text-gray-500 mt-1">
                                            8:30 AM — 7:00 PM
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* RIGHT */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="
                            bg-white/80 backdrop-blur-2xl
                            border border-white/40
                            shadow-2xl
                            rounded-[36px]
                            p-8 md:p-10
                        "
                        >
                            <p className="text-gray-600 text-xs font-bold uppercase tracking-[0.3em] mb-5">
                                Send Message
                            </p>

                            <h2 className="font-display text-4xl font-black tracking-tight text-gray-950 leading-tight">
                                Tell Us What
                                <br />
                                You Need
                            </h2>

                            <form className="mt-10 space-y-5">
                                <div>
                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="
                                        w-full px-5 py-4
                                        rounded-2xl border border-gray-200
                                        bg-white
                                        focus:outline-none
                                        focus:ring-4 focus:ring-gray-100
                                        focus:border-gray-300
                                        transition-all
                                    "
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                        Phone Number
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="+254..."
                                        className="
                                        w-full px-5 py-4
                                        rounded-2xl border border-gray-200
                                        bg-white
                                        focus:outline-none
                                        focus:ring-4 focus:ring-gray-100
                                        focus:border-gray-300
                                        transition-all
                                    "
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                        Message
                                    </label>

                                    <textarea
                                        rows="6"
                                        placeholder="Tell us what product or service you're interested in..."
                                        className="
                                        w-full px-5 py-4
                                        rounded-2xl border border-gray-200
                                        bg-white
                                        resize-none
                                        focus:outline-none
                                        focus:ring-4 focus:ring-gray-100
                                        focus:border-gray-300
                                        transition-all
                                    "
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="
                                    w-full inline-flex items-center justify-center gap-2
                                    px-7 py-4 rounded-2xl
                                    bg-gray-500 hover:bg-gray-600
                                    text-white font-semibold
                                    shadow-lg shadow-gray-500/20
                                    transition-all duration-300
                                    hover:-translate-y-1
                                "
                                >
                                    Send Message
                                    <Send size={18} />
                                </button>
                            </form>

                            {/* SOCIAL */}
                            <div className="mt-10 pt-8 border-t border-gray-100">
                                <a
                                    href="https://www.tiktok.com/@chriscaptain_hd"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                    inline-flex items-center gap-2
                                    text-gray-500 hover:text-gray-500
                                    transition-colors
                                "
                                >
                                    <ExternalLink size={16} />
                                    Follow us on TikTok
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* MAP CTA */}
            <section className="pb-24 px-5 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[40px] bg-gray-950">
                    <div className="absolute inset-0 opacity-20">
                        <img
                            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1600&q=80"
                            alt=""
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="relative z-10 py-24 px-8 text-center">
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.3em] mb-5">
                            Visit Our Store
                        </p>

                        <h2 className="font-display text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
                            Experience The Gear
                            <br />
                            In Person
                        </h2>

                        <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-8">
                            Visit our Nairobi store and test cameras,
                            drones, microphones, lighting equipment
                            and accessories before buying.
                        </p>

                        <a
                            href="https://maps.google.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                            inline-flex items-center gap-2
                            mt-10 px-8 py-4 rounded-2xl
                            bg-white text-gray-900
                            font-bold
                            hover:bg-gray-100
                            transition-all duration-300
                            hover:-translate-y-1
                        "
                        >
                            Open Google Maps
                            <ExternalLink size={18} />
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}