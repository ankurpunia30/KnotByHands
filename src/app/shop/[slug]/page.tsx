import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/lib/products";
import ProductImageGallery from "@/components/products/ProductImageGallery";
import ProductActions from "@/components/products/ProductActions";
import RelatedProducts from "@/components/products/RelatedProducts";
import { formatPrice } from "@/lib/utils";
import { Package, RefreshCw, Truck } from "lucide-react";
import Link from "next/link";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  const image = product.images?.[0];
  const title = `${product.name} | KnotsByHand`;
  const description = product.description.slice(0, 160);

  return {
    title: product.name,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: image
        ? [{ url: image, width: 1200, height: 630, alt: product.name }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product.category_id, product.id);

  return (
    <div className="bg-[var(--background)]">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <nav className="flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-[var(--primary)]">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[var(--primary)]">Shop</Link>
          {product.category && (
            <>
              <span>/</span>
              <Link href={`/shop?category=${product.category.slug}`} className="hover:text-[var(--primary)]">
                {product.category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-[var(--foreground)] font-medium truncate max-w-[12rem]">{product.name}</span>
        </nav>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Gallery */}
          <ProductImageGallery images={product.images ?? []} productName={product.name} />

          {/* Details */}
          <div className="flex flex-col gap-5">
            {product.category && (
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                {product.category.name}
              </p>
            )}
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] leading-tight">
              {product.name}
            </h1>
            <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>

            {/* ProductActions: variant selector, qty, add-to-cart */}
            <ProductActions product={product} />

            {/* Delivery info */}
            <div className="border border-[var(--border)] rounded-2xl p-4 flex flex-col gap-3 mt-2">
              {[
                { icon: Truck, text: "Free delivery on orders above ₹999" },
                { icon: Package, text: "Dispatched in 3–5 business days" },
                { icon: RefreshCw, text: "Easy replacement for damaged items" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-gray-600">
                  <Icon className="w-4 h-4 text-[var(--primary)] flex-shrink-0" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <RelatedProducts products={related} />
    </div>
  );
}
