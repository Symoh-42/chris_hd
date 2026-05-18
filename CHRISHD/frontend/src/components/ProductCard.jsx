import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, XCircle } from "lucide-react";

function formatKES(n) {
    return "KES " + n.toLocaleString();
}

export default function ProductCard({ product }) {
    const waMsg = encodeURIComponent(
        `Hi ChrisHD! I'm interested in the ${product.name} (${formatKES(product.price)}). Is it available?`
    );
    const waUrl = `https://wa.me/254710240366?text=${waMsg}`;

    return (
        <div className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
            {/* Image */}
            <Link to={`/product/${product.id}`} className="block relative overflow-hidden aspect-[4/3] bg-gray-50">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.badge && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-gray-500 text-white text-xs font-semibold rounded-full shadow">
                        {product.badge}
                    </span>
                )}
                {!product.inStock && (
                    <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                        <span className="px-3 py-1.5 bg-gray-800 text-white text-xs font-semibold rounded-full">
                            Out of Stock
                        </span>
                    </div>
                )}
            </Link>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1">
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-widest mb-1">{product.brand}</div>
                <Link to={`/product/${product.id}`}>
                    <h3 className="font-display text-base font-bold text-gray-900 leading-snug mb-1 hover:text-gray-600 transition-colors">
                        {product.name}
                    </h3>
                </Link>
                <p className="text-gray-500 text-xs mb-4 leading-relaxed flex-1">{product.tagline}</p>

                <div className="flex items-center justify-between mt-auto">
                    <div>
                        <span className="text-lg font-bold text-gray-900">{formatKES(product.price)}</span>
                        <div className="flex items-center gap-1 mt-0.5">
                            {product.inStock ? (
                                <>
                                    <CheckCircle size={11} className="text-green-500" />
                                    <span className="text-xs text-green-600 font-medium">In Stock</span>
                                </>
                            ) : (
                                <>
                                    <XCircle size={11} className="text-red-400" />
                                    <span className="text-xs text-red-500 font-medium">Out of Stock</span>
                                </>
                            )}
                        </div>
                    </div>
                    <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-2 bg-green-500 text-white text-xs font-semibold rounded-xl hover:bg-green-600 transition-colors"
                    >
                        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Enquire
                    </a>
                </div>
            </div>
        </div>
    );
}