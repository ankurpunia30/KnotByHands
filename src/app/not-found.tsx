import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--background)] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl mb-6">🧶</div>
        <h1 className="text-4xl font-bold text-[var(--foreground)] mb-3">404</h1>
        <p className="text-lg text-gray-600 mb-2">Oops! This page got tangled up.</p>
        <p className="text-sm text-gray-400 mb-8">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white px-6 py-3 rounded-full font-semibold text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Go Home
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--accent)] px-6 py-3 rounded-full font-semibold text-sm transition-colors"
          >
            Browse Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
