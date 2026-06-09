// components/BuyButton.tsx
'use client';

import { useRouter } from 'next/navigation';

export function BuyButton({
  productId,
}: {
  productId: string;
}) {
  const router = useRouter();

  async function handleBuy() {
    try {
      const res = await fetch('/api/purchase', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'Something went wrong');
        return;
      }

      // Redirect to checkout with the order ID
      router.push(`/checkout/${data.purchaseId}`);
    } catch (error) {
      console.error('Buy error:', error);
      alert('Failed to process purchase. Please try again.');
    }
  }

  return (
    <button 
      onClick={handleBuy}
      className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
    >
      Buy Now
    </button>
  );
}






// 'use client';

// import { useRouter } from 'next/navigation';

// export function BuyButton({
//   productId,
// }: {
//   productId: string;
// }) {
//   const router = useRouter();

//   async function handleBuy() {
//     const res = await fetch('/api/purchase', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         productId,
//       }),
//     });

//     const data = await res.json();

//     if (!res.ok) {
//       alert(data.error);
//       return;
//     }

//     router.push(`/checkout/${data.purchaseId}`);
//   }

//   return (
//     <button onClick={handleBuy}>
//       Buy Now
//     </button>
//   );
// }