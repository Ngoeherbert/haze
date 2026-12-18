import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useStore } from "../store/useStore";
import ProductCard from "../components/ProductCard";

export default function CategoryPage() {
  const { slug } = useParams();
  const { products, categories, fetchProducts, fetchCategories, isLoading } = useStore();

  useEffect(() => {
    fetchCategories();
    fetchProducts(slug);
  }, [fetchProducts, fetchCategories, slug]);

  const category = categories.find((c) => c.slug === slug);
  const categoryProducts = products.filter((p) => p.categoryId === category?.id);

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
        <nav className="mb-6 text-sm text-gray-500">
          <Link to="/" className="hover:text-brand">Home</a>
          <span className="mx-2 text-gray-400">/</span>
          <Link to="/shop" className="hover:text-brand">Shop</a>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-900 font-medium">{category?.name || slug}</span>
        </nav>

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">{category?.name || slug}</h1>
        </div>

        <p className="text-gray-600 mb-8">{category?.description || "Browse our selection."}</p>

        {categoryProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500">No products in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
