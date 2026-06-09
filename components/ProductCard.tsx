import Link from "next/link";

export default function ProductCard({ product }: any) {
  return (
    <div className="border rounded-xl p-4">
      <h2 className="text-xl font-semibold">{product.title}</h2>
      <p className="text-gray-500">{product.description}</p>

      <p className="mt-2 font-bold">
        ${product.price / 100}
      </p>

      <Link
        href={`/product/${product.id}`}
        className="inline-block mt-3 bg-black text-white px-4 py-2 rounded"
      >
        View Product
      </Link>
    </div>
  );
}