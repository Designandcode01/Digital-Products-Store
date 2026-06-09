// // app/api/user/orders/route.ts
// import { auth } from '@clerk/nextjs/server';
// import { prisma } from '@/lib/prisma';
// import { NextResponse } from 'next/server';

// export async function GET() {
//   try {
//     const { userId: clerkId } = await auth();
    
//     if (!clerkId) {
//       return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
//     }

//     // Get user from database
//     const user = await prisma.user.findUnique({
//       where: { clerkId },
//       select: { id: true }
//     });

//     if (!user) {
//       return NextResponse.json({ error: 'User not found' }, { status: 404 });
//     }

//     // Get all orders with payment and product details
//     const orders = await prisma.order.findMany({
//       where: { userId: user.id },
//       include: {
//         product: true,
//         payment: true
//       },
//       orderBy: {
//         createdAt: 'desc'
//       }
//     });

//     return NextResponse.json(orders);
    
//   } catch (error) {
//     console.error('Error fetching user orders:', error);
//     return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
//   }
// }
/////////////////////////////////////////////////////////////
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';

export async function GET() {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Fetch all orders for the authenticated user
    const orders = await prisma.order.findMany({
      where: { userId },
      include: {
        product: true,
        payment: true, // Include payment information if it exists
      },
      orderBy: {
        createdAt: 'desc', // Show newest orders first
      },
    });

    return NextResponse.json({
      success: true,
      orders,
      count: orders.length,
    });
  } catch (error) {
    console.error('Error fetching user orders:', error);
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}