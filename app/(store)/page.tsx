import ProductCard from "@/components/ProductCard";
import { prisma } from "@/lib/prisma";

export default async function StorePage() {
  const products = await prisma.product.findMany();

  return (
    <main className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Digital Products Store
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </main>
  );
}