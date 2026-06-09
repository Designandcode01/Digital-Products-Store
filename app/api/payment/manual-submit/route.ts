// app/api/payment/manual-submit/route.ts
import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    console.log('=== Manual Payment Submission Started ===');
    
    // Get the session from Clerk
    const { userId } = await auth();
    console.log('1. User ID from Clerk:', userId);
    
    // Check if user is authenticated
    if (!userId) {
      console.log('❌ No userId found');
      return NextResponse.json(
        { error: 'Unauthorized - Please sign in' },
        { status: 401 }
      );
    }

    // Parse request body
    const body = await req.json();
    console.log('2. Request body received:', body);
    
    const { orderId, bankReference, transactionId } = body;

    // Validate required fields with detailed logging
    const missingFields = [];
    if (!orderId) missingFields.push('orderId');
    if (!bankReference) missingFields.push('bankReference');
    if (!transactionId) missingFields.push('transactionId');
    
    if (missingFields.length > 0) {
      console.log('❌ Missing required fields:', missingFields);
      return NextResponse.json(
        { 
          error: 'Missing required fields',
          missingFields: missingFields,
          received: { orderId, bankReference, transactionId }
        },
        { status: 400 }
      );
    }
    
    console.log('✅ All required fields present');

    // Verify the order belongs to this user AND include the product
    console.log('3. Fetching order with ID:', orderId);
    const order = await prisma.order.findFirst({
      where: {
        id: orderId,
        user: {
          clerkId: userId
        }
      },
      include: {
        payment: true,
        product: true
      }
    });

    if (!order) {
      console.log('❌ Order not found for user:', userId);
      return NextResponse.json(
        { error: 'Order not found or access denied' },
        { status: 404 }
      );
    }
    
    console.log('✅ Order found:', { orderId: order.id, status: order.status });
    console.log('4. Product data:', order.product ? 'Found' : 'Missing');

    // Verify product exists
    if (!order.product) {
      console.log('❌ Product not found for order');
      return NextResponse.json(
        { error: 'Product not found for this order' },
        { status: 404 }
      );
    }
    
    console.log('✅ Product price:', order.product.price);

    // Check if payment already exists and is not pending
    if (order.payment && order.payment.status !== 'pending') {
      console.log('❌ Payment already processed with status:', order.payment.status);
      return NextResponse.json(
        { error: 'Payment already processed' },
        { status: 400 }
      );
    }

    // Prepare payment data
    const paymentData = {
      orderId: order.id,
      amount: order.product.price,
      paymentMethod: 'bank_transfer',
      transactionId: transactionId,
      bankReference: bankReference,
      status: 'pending' as const
    };
    
    console.log('5. Creating/updating payment with data:', {
      ...paymentData,
      transactionId: '***HIDDEN***',
      bankReference: '***HIDDEN***'
    });

    // Update or create payment
    const updatedPayment = await prisma.payment.upsert({
      where: {
        orderId: order.id
      },
      update: {
        transactionId: transactionId,
        bankReference: bankReference,
        status: 'pending',
        updatedAt: new Date()
      },
      create: paymentData
    });

    console.log('✅ Payment created/updated:', updatedPayment.id);

    // Update order status to PENDING if it's not already
    await prisma.order.update({
      where: { id: order.id },
      data: { 
        status: 'PENDING' 
      }
    });
    
    console.log('✅ Order status updated to PENDING');

    console.log('=== Payment submission successful ===');
    return NextResponse.json({
      success: true,
      payment: updatedPayment,
      message: 'Payment submitted successfully. Awaiting admin approval.'
    });

  } catch (error) {
    console.error('❌ Payment submission error:', error);
    
    // More detailed error response for debugging
    const errorMessage = error instanceof Error ? error.message : 'Internal server error';
    const errorStack = error instanceof Error ? error.stack : undefined;
    
    console.error('Error details:', errorMessage);
    console.error('Stack trace:', errorStack);
    
    return NextResponse.json(
      { 
        error: 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? errorMessage : undefined
      },
      { status: 500 }
    );
  }
}


// import { NextResponse } from 'next/server';
// import { prisma } from '@/lib/prisma';
// import { auth } from '@clerk/nextjs/server';

// export async function POST(req: Request) {
//   try {
//     const { userId } = await auth();
//     if (!userId) {
//       return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
//     }

//     const { orderId, transactionId, paymentMethod, amount } = await req.json();

//     if (!orderId || !transactionId) {
//       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
//     }

//     // Get the order
//     const order = await prisma.order.findUnique({
//       where: { id: orderId },
//       include: { product: true }
//     });

//     if (!order) {
//       return NextResponse.json({ error: 'Order not found' }, { status: 404 });
//     }

//     // Verify order belongs to user
//     if (order.userId !== userId) {
//       return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
//     }

//     // Check if payment already exists
//     const existingPayment = await prisma.payment.findUnique({
//       where: { orderId }
//     });

//     if (existingPayment) {
//       return NextResponse.json({ 
//         error: 'Payment already submitted for this order' 
//       }, { status: 400 });
//     }

//     // Create payment record
//     const payment = await prisma.payment.create({
//       data: {
//         orderId,
//         amount: order.product.price,
//         paymentMethod,
//         transactionId,
//         status: 'pending'
//       }
//     });

//     // Update order status to PAID (awaiting admin approval)
//     await prisma.order.update({
//       where: { id: orderId },
//       data: { status: 'PAID' }
//     });

//     // TODO: Send email notification to admin and user
//     // You can integrate with Resend, Nodemailer, etc.

//     return NextResponse.json({
//       success: true,
//       payment,
//       message: 'Payment details submitted successfully. Awaiting admin approval.'
//     });

//   } catch (error) {
//     console.error('Error submitting manual payment:', error);
//     return NextResponse.json(
//       { error: 'Failed to submit payment details' },
//       { status: 500 }
//     );
//   }
// }