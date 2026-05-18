import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
    Search,
    X,
    SlidersHorizontal,
    ChevronRight,
} from "lucide-react";

import { motion } from "framer-motion";

import { PRODUCTS, CATEGORIES } from "../data/products";
import ProductCard from "../components/ProductCard";

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
        },
    },
};

export default function Products() {
    const [searchParams, setSearchParams] = useSearchParams();

    const [query, setQuery] = useState("");
    const [activeCat, setActiveCat] = useState(
        searchParams.get("cat") || "all"
    );
    const [brand, setBrand] = useState("all");
    const [inStockOnly, setInStockOnly] = useState(false);

    useEffect(() => {
        const cat = searchParams.get("cat");

        if (cat) setActiveCat(cat);
    }, [searchParams]);

    const handleCat = (cat) => {
        setActiveCat(cat);

        if (cat === "all") {
            searchParams.delete("cat");
        } else {
            searchParams.set("cat", cat);
        }

        setSearchParams(searchParams, { replace: true });
    };

    const allBrands = [
        "all",
        ...Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort(),
    ];

    const filtered = PRODUCTS.filter((p) => {
        const matchCat =
            activeCat === "all" || p.category === activeCat;

        const matchBrand =
            brand === "all" || p.brand === brand;

        const matchStock =
            !inStockOnly || p.inStock;

        const matchQuery =
            !query ||
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.brand.toLowerCase().includes(query.toLowerCase()) ||
            p.tagline.toLowerCase().includes(query.toLowerCase());

        return (
            matchCat &&
            matchBrand &&
            matchStock &&
            matchQuery
        );
    });

    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,#eef2ff,white_40%)]">
            {/* HEADER */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-black" />

                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gray-500/10 rounded-full blur-3xl" />

                <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-24">
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                    >
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.3em] mb-5">
                            ChrisHD Store
                        </p>

                        <h1 className="font-display text-5xl md:text-7xl font-black tracking-tight text-white leading-[1.02]">
                            Explore Our
                            <br />
                            Products
                        </h1>

                        <p className="mt-6 text-lg text-gray-400 leading-8 max-w-2xl">
                            Browse premium cameras, drones, lenses,
                            microphones, lighting equipment and
                            filmmaking accessories from world-class
                            brands.
                        </p>

                        <div className="flex flex-wrap items-center gap-8 mt-10">
                            <div>
                                <h3 className="text-3xl font-black text-white">
                                    {PRODUCTS.length}+
                                </h3>

                                <p className="text-sm text-gray-400 mt-1">
                                    Products
                                </p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-black text-white">
                                    {CATEGORIES.length}
                                </h3>

                                <p className="text-sm text-gray-400 mt-1">
                                    Categories
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CONTENT */}
            <section className="relative z-20 -mt-12 pb-24">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    {/* FILTER CARD */}
                    <div className="bg-white/80 backdrop-blur-2xl border border-white/40 shadow-2xl rounded-[32px] p-6 md:p-8">
                        {/* TOP */}
                        <div className="flex flex-col lg:flex-row gap-4">
                            {/* SEARCH */}
                            <div className="relative flex-1">
                                <Search
                                    size={18}
                                    className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type="text"
                                    placeholder="Search products, brands, accessories..."
                                    value={query}
                                    onChange={(e) =>
                                        setQuery(e.target.value)
                                    }
                                    className="
                                    w-full pl-12 pr-12 py-4
                                    rounded-2xl border border-gray-200
                                    bg-white/80 backdrop-blur-md
                                    text-sm text-gray-800
                                    placeholder:text-gray-400
                                    focus:outline-none
                                    focus:ring-4 focus:ring-gray-100
                                    focus:border-gray-300
                                    transition-all
                                "
                                />

                                {query && (
                                    <button
                                        onClick={() => setQuery("")}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition"
                                    >
                                        <X size={18} />
                                    </button>
                                )}
                            </div>

                            {/* BRAND */}
                            <div className="relative">
                                <select
                                    value={brand}
                                    onChange={(e) =>
                                        setBrand(e.target.value)
                                    }
                                    className="
                                    appearance-none
                                    px-5 py-4 pr-10
                                    rounded-2xl border border-gray-200
                                    bg-white text-sm font-medium
                                    text-gray-700
                                    focus:outline-none
                                    focus:ring-4 focus:ring-gray-100
                                    min-w-[200px]
                                "
                                >
                                    {allBrands.map((b) => (
                                        <option key={b} value={b}>
                                            {b === "all"
                                                ? "All Brands"
                                                : b}
                                        </option>
                                    ))}
                                </select>

                                <SlidersHorizontal
                                    size={16}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                                />
                            </div>

                            {/* STOCK */}
                            <label
                                className="
                                flex items-center gap-3
                                px-5 py-4 rounded-2xl
                                border border-gray-200
                                bg-white text-sm font-medium
                                text-gray-700 cursor-pointer
                                hover:border-gray-200
                                transition-all
                            "
                            >
                                <input
                                    type="checkbox"
                                    checked={inStockOnly}
                                    onChange={(e) =>
                                        setInStockOnly(
                                            e.target.checked
                                        )
                                    }
                                    className="accent-gray-500 w-4 h-4"
                                />

                                In Stock Only
                            </label>
                        </div>

                        {/* CATEGORY PILLS */}
                        <div className="flex flex-wrap gap-3 mt-8">
                            <button
                                onClick={() => handleCat("all")}
                                className={`
                                px-5 py-2.5 rounded-full
                                text-sm font-semibold
                                transition-all duration-300
                                ${
                                    activeCat === "all"
                                        ? "bg-gray-500 text-white shadow-lg shadow-gray-500/20"
                                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }
                            `}
                            >
                                All Categories
                            </button>

                            {CATEGORIES.map((c) => (
                                <button
                                    key={c.id}
                                    onClick={() => handleCat(c.id)}
                                    className={`
                                    px-5 py-2.5 rounded-full
                                    text-sm font-semibold
                                    transition-all duration-300
                                    ${
                                        activeCat === c.id
                                            ? "bg-gray-500 text-white shadow-lg shadow-gray-500/20"
                                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                    }
                                `}
                                >
                                    {c.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* RESULTS */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-10 mb-10">
                        <div>
                            <p className="text-sm text-gray-500">
                                Showing{" "}
                                <span className="font-bold text-gray-900">
                                    {filtered.length}
                                </span>{" "}
                                product
                                {filtered.length !== 1 ? "s" : ""}
                            </p>

                            {activeCat !== "all" && (
                                <p className="text-sm text-gray-500 mt-1">
                                    Category:
                                    <span className="font-semibold text-gray-800 ml-1">
                                        {
                                            CATEGORIES.find(
                                                (c) =>
                                                    c.id === activeCat
                                            )?.label
                                        }
                                    </span>
                                </p>
                            )}
                        </div>

                        <button
                            onClick={() => {
                                setQuery("");
                                setBrand("all");
                                setInStockOnly(false);
                                handleCat("all");
                            }}
                            className="
                            inline-flex items-center gap-2
                            text-sm font-semibold text-gray-600
                            hover:gap-3 transition-all
                        "
                        >
                            Clear Filters
                            <ChevronRight size={16} />
                        </button>
                    </div>

                    {/* PRODUCTS GRID */}
                    {filtered.length > 0 ? (
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate="show"
                            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                        >
                            {filtered.map((p) => (
                                <ProductCard
                                    key={p.id}
                                    product={p}
                                />
                            ))}
                        </motion.div>
                    ) : (
                        <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm py-24 px-8 text-center">
                            <div className="text-6xl mb-6">🔍</div>

                            <h3 className="font-display text-3xl font-black text-gray-900 mb-4">
                                No Products Found
                            </h3>

                            <p className="text-gray-500 max-w-md mx-auto leading-7">
                                We couldn’t find any products matching
                                your filters. Try adjusting your search
                                or clearing filters.
                            </p>

                            <button
                                onClick={() => {
                                    setQuery("");
                                    setBrand("all");
                                    setInStockOnly(false);
                                    handleCat("all");
                                }}
                                className="
                                mt-8 inline-flex items-center gap-2
                                px-7 py-4 rounded-2xl
                                bg-gray-500 hover:bg-gray-600
                                text-white font-semibold
                                shadow-lg shadow-gray-500/20
                                transition-all duration-300
                                hover:-translate-y-1
                            "
                            >
                                Clear All Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}