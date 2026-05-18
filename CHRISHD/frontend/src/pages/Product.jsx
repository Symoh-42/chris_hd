import { useParams, Link, useNavigate } from "react-router-dom";

import {
    ArrowLeft,
    CheckCircle2,
    XCircle,
    ChevronRight,
    ShieldCheck,
    Truck,
    Phone,
    Star,
    BadgeCheck,
    ShoppingBag,
} from "lucide-react";

import { motion } from "framer-motion";

import { PRODUCTS, CATEGORIES } from "../data/products";
import ProductCard from "../components/ProductCard";

function formatKES(n) {
    return "KES " + n.toLocaleString();
}

const WA_ICON = (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
);

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
        },
    },
};

export default function Product() {
    const { id } = useParams();
    const navigate = useNavigate();

    const product = PRODUCTS.find((p) => p.id === id);

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white px-6">
                <div className="text-center">
                    <div className="text-7xl mb-6">📷</div>

                    <h2 className="font-display text-4xl font-black text-gray-900 mb-4">
                        Product not found
                    </h2>

                    <p className="text-gray-500 mb-8">
                        The product you’re looking for does not exist.
                    </p>

                    <Link
                        to="/products"
                        className="
                        inline-flex items-center gap-2
                        px-6 py-3 rounded-2xl
                        bg-gray-500 text-white font-semibold
                        hover:bg-gray-600
                        transition-all
                    "
                    >
                        <ArrowLeft size={18} />
                        Back to Shop
                    </Link>
                </div>
            </div>
        );
    }

    const waMsg = encodeURIComponent(
        `Hi ChrisHD! I'm interested in the *${product.name}* (${formatKES(
            product.price
        )}). Is it available?`
    );

    const waUrl = `https://wa.me/254710240366?text=${waMsg}`;

    const catLabel =
        CATEGORIES.find((c) => c.id === product.category)?.label ||
        product.category;

    const related = PRODUCTS.filter(
        (p) =>
            p.category === product.category &&
            p.id !== product.id
    ).slice(0, 4);

    return (
        <div className="bg-[radial-gradient(circle_at_top,#eef2ff,white_40%)] min-h-screen overflow-hidden">
            {/* BREADCRUMB */}
            <div className="border-b border-gray-100 bg-white/70 backdrop-blur-xl sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-sm">
                    <Link
                        to="/"
                        className="text-gray-500 hover:text-gray-600 transition-colors"
                    >
                        Home
                    </Link>

                    <ChevronRight
                        size={14}
                        className="text-gray-300"
                    />

                    <Link
                        to="/products"
                        className="text-gray-500 hover:text-gray-600 transition-colors"
                    >
                        Products
                    </Link>

                    <ChevronRight
                        size={14}
                        className="text-gray-300"
                    />

                    <span className="font-medium text-gray-900 truncate">
                        {product.name}
                    </span>
                </div>
            </div>

            {/* PRODUCT */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="
                        inline-flex items-center gap-2
                        text-sm text-gray-500
                        hover:text-gray-900
                        transition-colors mb-10
                    "
                    >
                        <ArrowLeft size={16} />
                        Go Back
                    </button>

                    <div className="grid lg:grid-cols-2 gap-16 items-start">
                        {/* IMAGE */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate="show"
                            className="relative"
                        >
                            <div
                                className="
                                rounded-[36px]
                                overflow-hidden
                                bg-white
                                border border-gray-100
                                shadow-2xl
                            "
                            >
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="
                                    w-full aspect-square object-cover
                                    hover:scale-105
                                    transition-transform duration-700
                                "
                                />
                            </div>

                            {product.badge && (
                                <div
                                    className="
                                    absolute top-6 left-6
                                    px-4 py-2 rounded-full
                                    bg-gray-500 text-white
                                    text-xs font-bold tracking-wide
                                    shadow-lg
                                "
                                >
                                    {product.badge}
                                </div>
                            )}
                        </motion.div>

                        {/* DETAILS */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate="show"
                            className="flex flex-col"
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <div
                                    className="
                                    px-3 py-1 rounded-full
                                    bg-gray-50 text-gray-600
                                    text-xs font-bold uppercase tracking-wide
                                "
                                >
                                    {product.gray}
                                </div>

                                <div
                                    className="
                                    flex items-center gap-1
                                    text-amber-500 text-sm font-semibold
                                "
                                >
                                    <Star
                                        size={15}
                                        className="fill-current"
                                    />
                                    4.9
                                </div>
                            </div>

                            <h1
                                className="
                                font-display text-4xl md:text-5xl
                                font-black tracking-tight
                                text-gray-950 leading-tight
                            "
                            >
                                {product.name}
                            </h1>

                            <p className="mt-6 text-lg text-gray-600 leading-8">
                                {product.tagline}
                            </p>

                            {/* PRICE */}
                            <div
                                className="
                                mt-8 p-6 rounded-3xl
                                bg-white border border-gray-100
                                shadow-lg
                            "
                            >
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                    <div>
                                        <p className="text-sm text-gray-400 font-medium">
                                            Price
                                        </p>

                                        <h2
                                            className="
                                            font-display text-4xl
                                            font-black text-gray-950 mt-1
                                        "
                                        >
                                            {formatKES(product.price)}
                                        </h2>
                                    </div>

                                    <div>
                                        {product.inStock ? (
                                            <div
                                                className="
                                                inline-flex items-center gap-2
                                                px-4 py-2 rounded-full
                                                bg-green-50 text-green-700
                                                border border-green-100
                                                font-semibold text-sm
                                            "
                                            >
                                                <CheckCircle2 size={16} />
                                                In Stock
                                            </div>
                                        ) : (
                                            <div
                                                className="
                                                inline-flex items-center gap-2
                                                px-4 py-2 rounded-full
                                                bg-red-50 text-red-700
                                                border border-red-100
                                                font-semibold text-sm
                                            "
                                            >
                                                <XCircle size={16} />
                                                Out of Stock
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* DESCRIPTION */}
                            <div className="mt-10">
                                <h3
                                    className="
                                    text-sm font-bold uppercase
                                    tracking-[0.2em]
                                    text-gray-500 mb-5
                                "
                                >
                                    Product Description
                                </h3>

                                <p className="text-gray-600 leading-8 text-lg">
                                    {product.description}
                                </p>
                            </div>

                            {/* SPECS */}
                            <div className="mt-10">
                                <h3
                                    className="
                                    text-sm font-bold uppercase
                                    tracking-[0.2em]
                                    text-gray-500 mb-5
                                "
                                >
                                    Key Features
                                </h3>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    {product.specs.map((s) => (
                                        <div
                                            key={s}
                                            className="
                                            flex items-start gap-3
                                            p-4 rounded-2xl
                                            bg-white border border-gray-100
                                        "
                                        >
                                            <div
                                                className="
                                                w-8 h-8 rounded-full
                                                bg-gray-50
                                                flex items-center justify-center
                                                flex-shrink-0
                                            "
                                            >
                                                <CheckCircle2
                                                    size={15}
                                                    className="text-gray-600"
                                                />
                                            </div>

                                            <p className="text-sm text-gray-700 leading-6">
                                                {s}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* CTA */}
                            <div className="flex flex-col sm:flex-row gap-4 mt-12">
                                <a
                                    href={waUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                    flex-1 inline-flex items-center justify-center gap-2
                                    px-7 py-4 rounded-2xl
                                    bg-green-500 hover:bg-green-600
                                    text-white font-bold
                                    shadow-lg shadow-green-500/20
                                    transition-all duration-300
                                    hover:-translate-y-1
                                "
                                >
                                    {WA_ICON}
                                    Order on WhatsApp
                                </a>

                                <a
                                    href="tel:+254710240366"
                                    className="
                                    inline-flex items-center justify-center gap-2
                                    px-7 py-4 rounded-2xl
                                    border border-gray-200
                                    bg-white
                                    text-gray-800 font-semibold
                                    hover:bg-gray-50
                                    transition-all duration-300
                                "
                                >
                                    <Phone size={18} />
                                    Call Us
                                </a>
                            </div>

                            {/* TRUST */}
                            <div className="grid sm:grid-cols-3 gap-4 mt-10">
                                {[
                                    {
                                        icon: ShieldCheck,
                                        title: "Authentic",
                                        text: "100% genuine products",
                                    },
                                    {
                                        icon: Truck,
                                        title: "Fast Delivery",
                                        text: "Delivery within Nairobi",
                                    },
                                    {
                                        icon: BadgeCheck,
                                        title: "Trusted",
                                        text: "500+ happy customers",
                                    },
                                ].map(({ icon: Icon, title, text }) => (
                                    <div
                                        key={title}
                                        className="
                                        p-5 rounded-2xl
                                        bg-white border border-gray-100
                                        text-center
                                    "
                                    >
                                        <div
                                            className="
                                            w-12 h-12 rounded-2xl
                                            bg-gray-50
                                            flex items-center justify-center
                                            mx-auto mb-4
                                        "
                                        >
                                            <Icon
                                                size={22}
                                                className="text-gray-600"
                                            />
                                        </div>

                                        <h4 className="font-bold text-gray-900">
                                            {title}
                                        </h4>

                                        <p className="text-sm text-gray-500 mt-1">
                                            {text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* RELATED */}
            {related.length > 0 && (
                <section className="pb-24">
                    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
                            <div>
                                <p className="text-gray-600 text-xs font-bold uppercase tracking-[0.3em] mb-3">
                                    More Products
                                </p>

                                <h2
                                    className="
                                    font-display text-4xl
                                    font-black tracking-tight
                                    text-gray-950
                                "
                                >
                                    Related Gear
                                </h2>
                            </div>

                            <Link
                                to={`/products?cat=${product.category}`}
                                className="
                                inline-flex items-center gap-2
                                text-gray-600 font-semibold
                                hover:gap-3 transition-all
                            "
                            >
                                View All
                                <ChevronRight size={16} />
                            </Link>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {related.map((p) => (
                                <ProductCard
                                    key={p.id}
                                    product={p}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA STRIP */}
            <section className="pb-24 px-5 sm:px-6 lg:px-8">
                <div
                    className="
                    max-w-7xl mx-auto
                    rounded-[40px]
                    bg-gradient-to-br from-gray-500 to-gray-700
                    overflow-hidden relative
                    shadow-2xl
                "
                >
                    <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl" />

                    <div className="relative z-10 px-8 py-20 text-center">
                        <div
                            className="
                            w-20 h-20 rounded-full
                            bg-white/10 backdrop-blur-xl
                            flex items-center justify-center
                            mx-auto mb-8
                        "
                        >
                            <ShoppingBag
                                size={36}
                                className="text-white"
                            />
                        </div>

                        <h2
                            className="
                            font-display text-4xl md:text-6xl
                            font-black tracking-tight
                            text-white leading-tight
                        "
                        >
                            Need Help Choosing
                            <br />
                            The Right Gear?
                        </h2>

                        <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto leading-8">
                            Talk to our team for personalized
                            recommendations on cameras, drones,
                            microphones, lighting and accessories.
                        </p>

                        <a
                            href="https://wa.me/254710240366"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                            inline-flex items-center gap-2
                            mt-10 px-8 py-4 rounded-2xl
                            bg-white text-gray-700
                            font-bold
                            hover:bg-gray-100
                            transition-all duration-300
                            hover:-translate-y-1
                        "
                        >
                            {WA_ICON}
                            Chat on WhatsApp
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}