import { BuyButton } from "@/components/BuyButton";
import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {

  const { id } = await params;

  const product = await prisma.product.findUnique({
    // where: { id: params.id },
    where: { id: id },
  });

  const { userId } = await auth();

  // ✅ handle missing product properly
  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold">{product.title}</h1>

      <p className="mt-2">{product.description}</p>

      <p className="mt-4 text-xl font-bold">
        ${product.price / 100}
      </p>

      {userId ? (
        <div className="mt-6">
          <BuyButton productId={product.id} />
        </div>
      ) : (
        <p className="mt-6 text-emerald-700">
          Please login to purchase
        </p>
      )}
    </div>
  );
}







// import { BuyButton } from "@/components/BuyButton";
// import { prisma } from "@/lib/prisma";
// import { auth } from "@clerk/nextjs/server";
// // import { auth } from "@clerk/nextjs/server";

// export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {

//   // Await the params first
//   const { id } = await params;

//   const product = await prisma.product.findUnique({
//     // where: { id: params.id },
//      where: { id: id },
//   });

//   // const { userId } = auth();
//   const { userId } = await auth();

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <h1 className="text-3xl font-bold">{product?.title}</h1>
//       <p className="mt-2">{product?.description}</p>

//       <p className="mt-4 text-xl font-bold">
//         ${product?.price / 100}
//       </p>

//       {/* {userId ? (
//         <form action="/api/purchase" method="POST">
//           <input type="hidden" name="productId" value={product?.id} />
//           <div className="mt-6 bg-blue-600 text-white px-6 py-3 rounded">
//             <BuyButton />
//           </div>
//         </form>
//       ) : (
//         <p className="mt-6 text-emerald-700">
//           Please login to purchase
//         </p>
//       )} */}

//       {userId ? (
        
//   <BuyButton productId={product?.id!} />
// ) : (
//   <p>Please login to purchase</p>
// )}

//     </div>
//   );
// }

