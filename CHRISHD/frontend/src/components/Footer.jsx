import { Link } from "react-router-dom";
import { Camera, MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { CATEGORIES } from "../data/products";

const WA_ICON = (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
);

const TIKTOK_ICON = (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.53V6.77a4.83 4.83 0 01-1.02-.08z" />
    </svg>
);

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
                {/* Brand */}
                <div className="md:col-span-1">
                    <Link to="/" className="inline-flex items-center gap-2.5 mb-5 group">
                        <div className="w-9 h-9 rounded-full bg-gray-500 flex items-center justify-center">
                            <Camera size={18} className="text-white" strokeWidth={2.5} />
                        </div>
                        <div>
                            <span className="font-display text-xl font-bold text-white leading-none block">ChrisHD</span>
                            <span className="text-[10px] tracking-[0.2em] uppercase text-gray-400 font-medium block leading-none">Camera Store</span>
                        </div>
                    </Link>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                        Nairobi's go-to destination for Canon, Nikon, Sony, DJI, and professional photography & videography gear.
                    </p>
                    <div className="flex items-center gap-3">
                        <a
                            href="https://wa.me/254710240366"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-9 h-9 rounded-full bg-green-600 flex items-center justify-center hover:bg-green-500 transition-colors"
                            aria-label="WhatsApp"
                        >
                            {WA_ICON}
                        </a>
                        <a
                            href="https://www.tiktok.com/@chriscaptain_hd"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center hover:bg-gray-600 transition-colors"
                            aria-label="TikTok"
                        >
                            {TIKTOK_ICON}
                        </a>
                    </div>
                </div>

                {/* Categories */}
                <div>
                    <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-5">Shop By Category</h4>
                    <ul className="space-y-2.5">
                        {CATEGORIES.map((c) => (
                            <li key={c.id}>
                                <Link
                                    to={`/products?cat=${c.id}`}
                                    className="text-sm text-gray-400 hover:text-white transition-colors"
                                >
                                    {c.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-5">Quick Links</h4>
                    <ul className="space-y-2.5">
                        {[
                            { to: "/", label: "Home" },
                            { to: "/products", label: "All Products" },
                            { to: "/about", label: "About Us" },
                            { to: "/contact", label: "Contact" },
                        ].map(({ to, label }) => (
                            <li key={to}>
                                <Link to={to} className="text-sm text-gray-400 hover:text-white transition-colors">
                                    {label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <a
                                href="https://wa.me/254710240366"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-green-400 hover:text-green-300 transition-colors flex items-center gap-1"
                            >
                                <ExternalLink size={12} /> Order via WhatsApp
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-5">Find Us</h4>
                    <ul className="space-y-4">
                        <li className="flex gap-3 text-sm text-gray-400">
                            <MapPin size={16} className="text-gray-400 flex-shrink-0 mt-0.5" />
                            <span>Jamia Mall, Shop G119<br />Nairobi, Kenya</span>
                        </li>
                        <li className="flex gap-3 text-sm text-gray-400">
                            <Phone size={16} className="text-gray-400 flex-shrink-0 mt-0.5" />
                            <div>
                                <a href="tel:+254710240366" className="block hover:text-white transition-colors">+254 710 240 366</a>
                                <a href="tel:+254707157333" className="block hover:text-white transition-colors">+254 707 157 333</a>
                            </div>
                        </li>
                        <li className="flex gap-3 text-sm text-gray-400">
                            <Clock size={16} className="text-gray-400 flex-shrink-0 mt-0.5" />
                            <span>Mon – Sat: 8am – 7pm<br />Sunday: By appointment</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-500">
                    <p>© {new Date().getFullYear()} ChrisHD Camera Store. All rights reserved.</p>
                    <p>Nairobi, Kenya · Est. 2019</p>
                </div>
            </div>
        </footer>
    );
}