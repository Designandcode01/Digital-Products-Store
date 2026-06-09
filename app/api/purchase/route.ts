// app/api/purchase/route.ts
import { prisma } from '@/lib/prisma';
import { auth, currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
// import { PrismaClient } from '../lib/generated/prisma';

// const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    console.log('1. Starting order creation...');
    
    const { userId } = await auth();
    const user = await currentUser();

    console.log('2. Auth check:', { userId: !!userId, user: !!user });

    if (!userId || !user) {
      return NextResponse.json(
        { error: 'You must be logged in to make a purchase' },
        { status: 401 }
      );
    }

    const email = user.emailAddresses[0]?.emailAddress;
    if (!email) {
      return NextResponse.json(
        { error: 'No email address found for user' },
        { status: 400 }
      );
    }

    const { productId } = await req.json();
    console.log('3. Product ID:', productId);

    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      );
    }

    // Check if product exists
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    console.log('4. Product found:', !!product);

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    // Find or create user in your database
    let dbUser = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    console.log('5. DB User found:', !!dbUser);

    if (!dbUser) {
      dbUser = await prisma.user.create({
        data: {
          clerkId: userId,
          email: email,
          role: 'USER', // Default role
        },
      });
      console.log('6. Created new user:', dbUser.id);
    }

    // Create the order (this is your "purchase")
    const order = await prisma.order.create({
      data: {
        userId: dbUser.id,
        productId: productId,
        status: 'PENDING',
      },
    });

    console.log('7. Order created:', order.id);

    return NextResponse.json({
      success: true,
      purchaseId: order.id, // Note: this is actually order.id
    });
  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}







// // app/api/purchase/route.ts
// import { prisma } from '@/lib/prisma';
// import { auth, currentUser } from '@clerk/nextjs/server';
// import { NextResponse } from 'next/server';
// // import { PrismaClient } from '@prisma/client';

// // const prisma = new PrismaClient();

// export async function POST(req: Request) {
//   try {
//     console.log('1. Starting purchase creation...');
    
//     const { userId } = await auth();
//     const user = await currentUser();

//     console.log('2. Auth check:', { userId: !!userId, user: !!user });

//     if (!userId || !user) {
//       return NextResponse.json(
//         { error: 'You must be logged in to make a purchase' },
//         { status: 401 }
//       );
//     }

//     const email = user.emailAddresses[0]?.emailAddress;
//     if (!email) {
//       return NextResponse.json(
//         { error: 'No email address found for user' },
//         { status: 400 }
//       );
//     }

//     const { productId } = await req.json();
//     console.log('3. Product ID:', productId);

//     if (!productId) {
//       return NextResponse.json(
//         { error: 'Product ID is required' },
//         { status: 400 }
//       );
//     }

//     // Check if product exists
//     const product = await prisma.product.findUnique({
//       where: { id: productId },
//     });

//     console.log('4. Product found:', !!product);

//     if (!product) {
//       return NextResponse.json(
//         { error: 'Product not found' },
//         { status: 404 }
//       );
//     }

//     // Find or create user
//     let dbUser = await prisma.user.findUnique({
//       where: { clerkId: userId },
//     });

//     console.log('5. DB User found:', !!dbUser);

//     if (!dbUser) {
//       dbUser = await prisma.user.create({
//         data: {
//           clerkId: userId,
//           email: email,
//           name: user.fullName || user.username || 'Anonymous',
//         },
//       });
//       console.log('6. Created new user:', dbUser.id);
//     }

//     // Create purchase
//     const purchase = await prisma.purchase.create({
//       data: {
//         userId: dbUser.id,
//         productId: productId,
//         status: 'pending',
//         amount: product.price,
//       },
//     });

//     console.log('7. Purchase created:', purchase.id);

//     return NextResponse.json({
//       success: true,
//       purchaseId: purchase.id,
//     });
//   } catch (error) {
//     console.error('Purchase creation error:', error);
//     return NextResponse.json(
//       { error: error instanceof Error ? error.message : 'Internal server error' },
//       { status: 500 }
//     );
//   } finally {
//     await prisma.$disconnect();
//   }
// }






// // import { auth, currentUser } from '@clerk/nextjs/server';
// // import { NextResponse } from 'next/server';
// // import { prisma } from '@/lib/prisma';

// // export async function POST(req: Request) {
// //   try {
// //     // Get the authenticated user from Clerk
// //     const { userId } = await auth();
// //     const user = await currentUser();

// //     if (!userId || !user) {
// //       return NextResponse.json(
// //         { error: 'You must be logged in to make a purchase' },
// //         { status: 401 }
// //       );
// //     }

// //     // Get the email from Clerk user
// //     const email = user.emailAddresses[0]?.emailAddress;
// //     if (!email) {
// //       return NextResponse.json(
// //         { error: 'No email address found for user' },
// //         { status: 400 }
// //       );
// //     }

// //     const { productId } = await req.json();

// //     if (!productId) {
// //       return NextResponse.json(
// //         { error: 'Product ID is required' },
// //         { status: 400 }
// //       );
// //     }

// //     // Check if product exists
// //     const product = await prisma.product.findUnique({
// //       where: { id: productId },
// //     });

// //     if (!product) {
// //       return NextResponse.json(
// //         { error: 'Product not found' },
// //         { status: 404 }
// //       );
// //     }

// //     // Find or create the user in your database
// //     let dbUser = await prisma.user.findUnique({
// //       where: { clerkId: userId },
// //     });

// //     if (!dbUser) {
// //       // Create the user in your database if they don't exist
// //       dbUser = await prisma.user.create({
// //         data: {
// //           clerkId: userId,
// //           email: email,
// //           name: user.fullName || user.username || 'Anonymous',
// //         },
// //       });
// //     }

// //     // Create the purchase record
// //     const purchase = await prisma.purchase.create({
// //       data: {
// //         userId: dbUser.id,
// //         productId: productId,
// //         status: 'pending',
// //         amount: product.price,
// //       },
// //     });

// //     return NextResponse.json({
// //       success: true,
// //       purchaseId: purchase.id,
// //     });
// //   } catch (error) {
// //     console.error('Purchase creation error:', error);
// //     return NextResponse.json(
// //       { error: 'Internal server error' },
// //       { status: 500 }
// //     );
// //   }
// // }






// // // import { NextRequest, NextResponse } from 'next/server';
// // // import { auth } from '@clerk/nextjs/server';
// // // import { prisma } from '@/lib/prisma'; // You'll need to set up this prisma instance
// // // import { randomBytes } from 'crypto';

// // // export async function POST(req: NextRequest) {
// // //   try {
// // //     const { userId } = await auth();
    
// // //     if (!userId) {
// // //       return NextResponse.json(
// // //         { error: 'Unauthorized' },
// // //         { status: 401 }
// // //       );
// // //     }

// // //     const { productId } = await req.json();

// // //     if (!productId) {
// // //       return NextResponse.json(
// // //         { error: 'Product ID is required' },
// // //         { status: 400 }
// // //       );
// // //     }

// // //     // Get the user from database using clerkId
// // //     const user = await prisma.user.findUnique({
// // //       where: { clerkId: userId },
// // //     });

// // //     if (!user) {
// // //       return NextResponse.json(
// // //         { error: 'User not found' },
// // //         { status: 404 }
// // //       );
// // //     }

// // //     // Get the product
// // //     const product = await prisma.product.findUnique({
// // //       where: { id: productId },
// // //     });

// // //     if (!product) {
// // //       return NextResponse.json(
// // //         { error: 'Product not found' },
// // //         { status: 404 }
// // //       );
// // //     }

// // //     // Create an order (purchase)
// // //     const order = await prisma.order.create({
// // //       data: {
// // //         status: 'PENDING',
// // //         userId: user.id,
// // //         productId: product.id,
// // //       },
// // //     });

// // //     return NextResponse.json({
// // //       purchaseId: order.id,
// // //       product: {
// // //         title: product.title,
// // //         price: product.price,
// // //       },
// // //     });
// // //   } catch (error) {
// // //     console.error('Purchase error:', error);
// // //     return NextResponse.json(
// // //       { error: 'Internal server error' },
// // //       { status: 500 }
// // //     );
// // //   }
// // // }









// // // // // app/api/purchase/route.ts

// // // // import { NextRequest, NextResponse } from "next/server";
// // // // import { prisma } from "@/lib/prisma";
// // // // import { auth } from "@clerk/nextjs/server";

// // // // export async function POST(req: NextRequest) {
// // // //   try {
// // // //     const { userId } = await auth();

// // // //     if (!userId) {
// // // //       return NextResponse.json(
// // // //         { error: "Unauthorized" },
// // // //         { status: 401 }
// // // //       );
// // // //     }

// // // //     const body = await req.json().catch(() => null);

// // // //     if (!body) {
// // // //       return NextResponse.json(
// // // //         { error: "Invalid JSON body" },
// // // //         { status: 400 }
// // // //       );
// // // //     }

// // // //     const { productId } = body;

// // // //     if (!productId || typeof productId !== "string") {
// // // //       return NextResponse.json(
// // // //         { error: "Valid productId is required" },
// // // //         { status: 400 }
// // // //       );
// // // //     }

// // // //     const product = await prisma.product.findUnique({
// // // //       where: { id: productId },
// // // //     });

// // // //     if (!product) {
// // // //       return NextResponse.json(
// // // //         { error: "Product not found" },
// // // //         { status: 404 }
// // // //       );
// // // //     }

// // // //     const existingPurchase = await prisma.purchase.findUnique({
// // // //       where: {
// // // //         userId_productId: {
// // // //           userId,
// // // //           productId,
// // // //         },
// // // //       },
// // // //     });

// // // //     if (existingPurchase) {
// // // //       return NextResponse.json(
// // // //         { error: "Already purchased" },
// // // //         { status: 400 }
// // // //       );
// // // //     }

// // // //     const purchase = await prisma.purchase.create({
// // // //       data: {
// // // //         userId,
// // // //         productId,
// // // //         amount: product.price,
// // // //         status: "pending",
// // // //       },
// // // //     });

// // // //     return NextResponse.json(
// // // //       {
// // // //         success: true,
// // // //         purchaseId: purchase.id,
// // // //       },
// // // //       { status: 201 }
// // // //     );
// // // //   } catch (error) {
// // // //     console.error("Purchase error:", error);

// // // //     return NextResponse.json(
// // // //       { error: "Internal server error" },
// // // //       { status: 500 }
// // // //     );
// // // //   }
// // // // }



// // // // // // app/api/purchase/route.ts
// // // // // import { NextRequest, NextResponse } from 'next/server';
// // // // // import { prisma } from '@/lib/prisma';
// // // // // import { auth } from '@clerk/nextjs/server';

// // // // // export async function POST(req: NextRequest) {
// // // // //   try {
// // // // //     const { userId } = await auth();
    
// // // // //     if (!userId) {
// // // // //       return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
// // // // //     }

// // // // //     const body = await req.json();
// // // // //     const { productId } = body;

// // // // //     if (!productId) {
// // // // //       return NextResponse.json(
// // // // //         { error: 'Product ID is required' },
// // // // //         { status: 400 }
// // // // //       );
// // // // //     }

// // // // //     // Get product details
// // // // //     const product = await prisma.product.findUnique({
// // // // //       where: { id: productId },
// // // // //     });

// // // // //     if (!product) {
// // // // //       return NextResponse.json(
// // // // //         { error: 'Product not found' },
// // // // //         { status: 404 }
// // // // //       );
// // // // //     }

// // // // //     // Check if user already purchased this product
// // // // //     const existingPurchase = await prisma.purchase.findUnique({
// // // // //       where: {
// // // // //         userId_productId: {
// // // // //           userId: userId,
// // // // //           productId: productId,
// // // // //         },
// // // // //       },
// // // // //     });

// // // // //     if (existingPurchase) {
// // // // //       return NextResponse.json(
// // // // //         { error: 'You have already purchased this product' },
// // // // //         { status: 400 }
// // // // //       );
// // // // //     }

// // // // //     // Create purchase with amount
// // // // //     const purchase = await prisma.purchase.create({
// // // // //       data: {
// // // // //         userId: userId,
// // // // //         productId: productId,
// // // // //         amount: product.price, // Add the amount field
// // // // //         status: 'pending',
// // // // //       },
// // // // //     });

// // // // //     // Here you would integrate with Stripe/Payment provider
// // // // //     // For now, we'll just return the purchase

// // // // //     return NextResponse.json({
// // // // //       success: true,
// // // // //       purchase,
// // // // //       product,
// // // // //     }, { status: 201 });

// // // // //   } catch (error) {
// // // // //     console.error('Purchase error:', error);
// // // // //     return NextResponse.json(
// // // // //       { error: 'Failed to process purchase' },
// // // // //       { status: 500 }
// // // // //     );
// // // // //   }
// // // // // }

// // // // // // GET endpoint to check if user has purchased a product
// // // // // export async function GET(req: NextRequest) {
// // // // //   try {
// // // // //     const { userId } = await auth();
    
// // // // //     if (!userId) {
// // // // //       return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
// // // // //     }

// // // // //     const { searchParams } = new URL(req.url);
// // // // //     const productId = searchParams.get('productId');

// // // // //     if (!productId) {
// // // // //       return NextResponse.json(
// // // // //         { error: 'Product ID is required' },
// // // // //         { status: 400 }
// // // // //       );
// // // // //     }

// // // // //     const purchase = await prisma.purchase.findUnique({
// // // // //       where: {
// // // // //         userId_productId: {
// // // // //           userId: userId,
// // // // //           productId: productId,
// // // // //         },
// // // // //       },
// // // // //     });

// // // // //     return NextResponse.json({
// // // // //       hasPurchased: !!purchase,
// // // // //       purchase,
// // // // //     });

// // // // //   } catch (error) {
// // // // //     console.error('Error checking purchase:', error);
// // // // //     return NextResponse.json(
// // // // //       { error: 'Failed to check purchase status' },
// // // // //       { status: 500 }
// // // // //     );
// // // // //   }
// // // // // }




// // // // // // app/api/purchase/route.ts
// // // // // import { auth } from '@clerk/nextjs/server';
// // // // // import { prisma } from '@/lib/prisma';
// // // // // import { NextResponse } from 'next/server';

// // // // // export async function POST(req: Request) {
// // // // //   try {
// // // // //     const { userId } = await auth();
    
// // // // //     if (!userId) {
// // // // //       return NextResponse.json(
// // // // //         { error: "Unauthorized" },
// // // // //         { status: 401 }
// // // // //       );
// // // // //     }

// // // // //     const { productId } = await req.json();

// // // // //     // Check if product exists
// // // // //     const product = await prisma.product.findUnique({
// // // // //       where: { id: productId }
// // // // //     });

// // // // //     if (!product) {
// // // // //       return NextResponse.json(
// // // // //         { error: "Product not found" },
// // // // //         { status: 404 }
// // // // //       );
// // // // //     }

// // // // //     // Ensure user exists in database
// // // // //     const user = await prisma.user.upsert({
// // // // //       where: { id: userId },
// // // // //       update: {},
// // // // //       create: {
// // // // //         id: userId,
// // // // //         email: "temp@example.com", // You should get this from Clerk session
// // // // //         name: "User", // You should get this from Clerk session
// // // // //       },
// // // // //     });

// // // // //     // Create purchase
// // // // //     const purchase = await prisma.purchase.create({
// // // // //       data: {
// // // // //         userId: user.id,
// // // // //         productId: product.id,
// // // // //       },
// // // // //     });

// // // // //     return NextResponse.json(purchase, { status: 201 });
    
// // // // //   } catch (error) {
// // // // //     console.error("Purchase error:", error);
// // // // //     return NextResponse.json(
// // // // //       { error: "Failed to create purchase" },
// // // // //       { status: 500 }
// // // // //     );
// // // // //   }
// // // // // }






// // // // // // import { auth } from '@clerk/nextjs/server';
// // // // // // import { prisma } from '@/lib/prisma';
// // // // // // import { NextResponse } from 'next/server';

// // // // // // export async function POST(req: Request) {
// // // // // //   try {
// // // // // //     const { userId } = await auth();

// // // // // //     if (!userId) {
// // // // // //       return NextResponse.json(
// // // // // //         { error: 'Unauthorized' },
// // // // // //         { status: 401 }
// // // // // //       );
// // // // // //     }

// // // // // //     const body = await req.json();

// // // // // //     const product = await prisma.product.findUnique({
// // // // // //       where: {
// // // // // //         id: body.productId,
// // // // // //       },
// // // // // //     });

// // // // // //     if (!product) {
// // // // // //       return NextResponse.json(
// // // // // //         { error: 'Product not found' },
// // // // // //         { status: 404 }
// // // // // //       );
// // // // // //     }

// // // // // //     const purchase = await prisma.purchase.create({
// // // // // //       data: {
// // // // // //         userId,
// // // // // //         productId: product.id,
// // // // // //         amount: product.price,
// // // // // //       },
// // // // // //     });

// // // // // //     return NextResponse.json({
// // // // // //       purchaseId: purchase.id,
// // // // // //     });
// // // // // //   } catch (error) {
// // // // // //     console.error(error);

// // // // // //     return NextResponse.json(
// // // // // //       { error: 'Something went wrong' },
// // // // // //       { status: 500 }
// // // // // //     );
// // // // // //   }
// // // // // // }







// // // // // // // import { NextResponse } from "next/server";
// // // // // // // import { prisma } from "@/lib/prisma";
// // // // // // // import { auth } from "@clerk/nextjs/server";

// // // // // // // export async function POST(req: Request) {


// // // // // // //   const { userId } = await auth();

// // // // // // //   if (!userId) return NextResponse.json({ error: "Unauthorized" });

// // // // // // //   const formData = await req.formData();
// // // // // // //   const productId = formData.get("productId") as string;

// // // // // // //   const product = await prisma.product.findUnique({
// // // // // // //     where: { id: productId },
// // // // // // //   });

// // // // // // //   if (!product) {
// // // // // // //     return NextResponse.json({ error: "Not found" });
// // // // // // //   }

// // // // // // //   const user = await prisma.user.upsert({
// // // // // // //     where: { clerkId: userId },
// // // // // // //     update: {},
// // // // // // //     create: {
// // // // // // //       clerkId: userId,
// // // // // // //       email: "unknown",
// // // // // // //     },
// // // // // // //   });

// // // // // // //   await prisma.purchase.create({
// // // // // // //     data: {
// // // // // // //       userId: user.id,
// // // // // // //       productId,
// // // // // // //       amount: product.price,
// // // // // // //     },
// // // // // // //   });

// // // // // // //   return NextResponse.redirect(
// // // // // // //     new URL("/success", req.url)
// // // // // // //   );
// // // // // // // }