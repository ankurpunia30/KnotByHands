"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, PlusCircle, FolderOpen } from "lucide-react";

const NAV = [
  { href: "/dashboard", label: "Orders", icon: LayoutDashboard },
  { href: "/dashboard/products", label: "Products", icon: Package },
  { href: "/dashboard/products/new", label: "Add Product", icon: PlusCircle },
  { href: "/dashboard/categories", label: "Categories", icon: FolderOpen },
];

export default function DashboardNav() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1 border-b border-[var(--border)] pt-2">
      {NAV.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-lg border-b-2 transition-colors ${
              active
                ? "border-[var(--primary)] text-[var(--primary)]"
                : "border-transparent text-gray-500 hover:text-[var(--foreground)]"
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
