import { useEffect, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useStore } from "../store/useStore";
import ProductCard from "../components/ProductCard";

export default function ShopPage() {
  const [searchParams] = useSearchParams();
  const { products, categories, brands, fetchProducts, fetchCategories, fetchBrands, isLoading } =
    useStore();

  const category = searchParams.get("category") || "";
  const q = searchParams.get("q") || "";
  const inStock = searchParams.get("inStock") === "true";

  useEffect(() => {
    fetchProducts(category || undefined);
    fetchCategories();
    fetchBrands();
  }, [fetchProducts, fetchCategories, fetchBrands, category]);

  const filtered = useMemo(() => {
    let result = products;
    if (q) {
      const query = q.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          (p.brand?.name || "").toLowerCase().includes(query) ||
          (p.category?.name || "").toLowerCase().includes(query),
      );
    }
    if (inStock) {
      result = result.filter((p) => p.stock > 0);
    }
    return result;
  }, [products, q, inStock]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="lg:w-64 flex-shrink-0">
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Categories</h3>
                <div className="space-y-2">
                  <Link
                    to="/shop"
                    className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                      !category ? "bg-brand text-white" : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    All
                  </Link>
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop/${cat.slug}`}
                      className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                        category === cat.slug ? "bg-brand text-white" : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Brands</h3>
                <div className="space-y-2">
                  {brands.map((brand) => (
                    <Link
                      key={brand.id}
                      to={`/shop?brand=${brand.slug}`}
                      className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      {brand.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="pt-4">
                <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600">
                  <input
                    type="checkbox"
                    checked={inStock}
                    onChange={() => {
                      const params = new URLSearchParams(searchParams);
                      if (inStock) params.delete("inStock");
                      else params.set("inStock", "true");
                      window.location.search = params.toString();
                    }}
                    className="rounded text-brand focus:ring-brand"
                  />
                  In stock only
                </label>
              </div>
            </div>
          </aside>

          <main className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {category ? categories.find((c) => c.slug === category)?.name || "Shop" : "Shop"}
              </h2>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={q}
                  onChange={(e) => {
                    const params = new URLSearchParams(searchParams);
                    if (e.target.value) params.set("q", e.target.value);
                    else params.delete("q");
                    window.location.search = params.toString();
                  }}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-brand focus:border-transparent outline-none"
                />
              </div>
            </div>

            <div className="mb-4 text-sm text-gray-500">
              {filtered.length} result{filtered.length !== 1 ? "s" : ""} found
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-500">No products found.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
