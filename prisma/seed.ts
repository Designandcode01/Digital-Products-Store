// import { PrismaClient } from '@prisma/client'

import { prisma } from "@/lib/prisma"

// const prisma = new PrismaClient()

async function main() {
  console.log('Starting seeding...')

  // Create Bank Accounts
  const bankAccount1 = await prisma.bankAccount.create({
    data: {
      bankName: 'Bank of America',
      accountTitle: 'TechStore Inc.',
      accountNumber: '1234567890',
      iban: 'US12345678901234567890',
      branchCode: 'BOA123',
      isActive: true,
    },
  })

  const bankAccount2 = await prisma.bankAccount.create({
    data: {
      bankName: 'Chase Bank',
      accountTitle: 'TechStore Holdings',
      accountNumber: '9876543210',
      iban: 'US98765432109876543210',
      branchCode: 'CHS456',
      isActive: true,
    },
  })

  const bankAccount3 = await prisma.bankAccount.create({
    data: {
      bankName: 'Wells Fargo',
      accountTitle: 'Digital Products LLC',
      accountNumber: '5551234567',
      iban: 'US55512345678901234567',
      branchCode: 'WF789',
      isActive: false,
    },
  })

  console.log('Created bank accounts:', bankAccount1.id, bankAccount2.id)

  // Create Products
  const product1 = await prisma.product.create({
    data: {
      title: 'Complete Web Development Bootcamp',
      description: 'Learn full-stack web development from scratch with React, Node.js, and PostgreSQL. Includes 40+ hours of video content and projects.',
      price: 49900, // $499.00
      fileUrl: 'https://storage.example.com/courses/web-dev-bootcamp.zip',
    },
  })

  const product2 = await prisma.product.create({
    data: {
      title: 'Mastering TypeScript',
      description: 'Deep dive into TypeScript with advanced patterns, real-world projects, and best practices for large-scale applications.',
      price: 29900, // $299.00
      fileUrl: 'https://storage.example.com/courses/typescript-mastery.zip',
    },
  })

  const product3 = await prisma.product.create({
    data: {
      title: 'UI/UX Design Fundamentals',
      description: 'Learn design principles, user research, prototyping, and create stunning interfaces using Figma.',
      price: 24900, // $249.00
      fileUrl: 'https://storage.example.com/courses/ui-ux-design.zip',
    },
  })

  const product4 = await prisma.product.create({
    data: {
      title: 'Python for Data Science',
      description: 'Master Python programming, data analysis, visualization, and machine learning with pandas, numpy, and scikit-learn.',
      price: 39900, // $399.00
      fileUrl: 'https://storage.example.com/courses/python-data-science.zip',
    },
  })

  const product5 = await prisma.product.create({
    data: {
      title: 'Mobile App Development with React Native',
      description: 'Build cross-platform mobile apps for iOS and Android using React Native and Expo.',
      price: 44900, // $449.00
      fileUrl: 'https://storage.example.com/courses/react-native.zip',
    },
  })

  console.log('Created products:', product1.title, product2.title, product3.title)

  // Create Users with Orders and Payments
  const user1 = await prisma.user.create({
    data: {
      clerkId: 'clerk_user_12345',
      email: 'john.doe@example.com',
      role: 'USER',
      orders: {
        create: [
          {
            status: 'PENDING',
            productId: product1.id,
            payment: {
              create: {
                amount: 49900,
                paymentMethod: 'bank_transfer',
                transactionId: 'TXN_001',
                bankReference: 'REF_123456',
                status: 'pending',
                adminNotes: 'Awaiting payment confirmation',
              },
            },
          },
          {
            status: 'APPROVED',
            productId: product2.id,
            payment: {
              create: {
                amount: 29900,
                paymentMethod: 'bank_transfer',
                transactionId: 'TXN_002',
                bankReference: 'REF_789012',
                status: 'approved',
                paidAt: new Date('2024-01-15T10:30:00Z'),
                approvedAt: new Date('2024-01-16T14:20:00Z'),
                adminNotes: 'Payment verified successfully',
              },
            },
          },
        ],
      },
    },
    include: {
      orders: {
        include: {
          payment: true,
        },
      },
    },
  })

  const user2 = await prisma.user.create({
    data: {
      clerkId: 'clerk_user_67890',
      email: 'jane.smith@example.com',
      role: 'ADMIN',
      orders: {
        create: [
          {
            status: 'APPROVED',
            productId: product3.id,
            payment: {
              create: {
                amount: 24900,
                paymentMethod: 'bank_transfer',
                transactionId: 'TXN_003',
                bankReference: 'REF_345678',
                status: 'approved',
                paidAt: new Date('2024-02-10T09:15:00Z'),
                approvedAt: new Date('2024-02-10T16:45:00Z'),
              },
            },
          },
          {
            status: 'REJECTED',
            productId: product4.id,
            payment: {
              create: {
                amount: 39900,
                paymentMethod: 'bank_transfer',
                transactionId: 'TXN_004',
                bankReference: 'REF_901234',
                status: 'failed',
                adminNotes: 'Payment verification failed - insufficient funds',
              },
            },
          },
        ],
      },
    },
    include: {
      orders: {
        include: {
          payment: true,
        },
      },
    },
  })

  const user3 = await prisma.user.create({
    data: {
      clerkId: 'clerk_user_11111',
      email: 'bob.johnson@example.com',
      role: 'USER',
      orders: {
        create: [
          {
            status: 'PENDING',
            productId: product5.id,
            payment: {
              create: {
                amount: 44900,
                paymentMethod: 'bank_transfer',
                transactionId: 'TXN_005',
                status: 'pending',
              },
            },
          },
        ],
      },
    },
    include: {
      orders: {
        include: {
          payment: true,
        },
      },
    },
  })

  const user4 = await prisma.user.create({
    data: {
      clerkId: 'clerk_user_22222',
      email: 'alice.williams@example.com',
      role: 'USER',
      orders: {
        create: [
          {
            status: 'APPROVED',
            productId: product1.id,
            payment: {
              create: {
                amount: 49900,
                paymentMethod: 'bank_transfer',
                transactionId: 'TXN_006',
                bankReference: 'REF_567890',
                status: 'approved',
                paidAt: new Date('2024-03-05T11:00:00Z'),
                approvedAt: new Date('2024-03-06T09:30:00Z'),
                adminNotes: 'All good',
              },
            },
          },
          {
            status: 'PENDING',
            productId: product3.id,
            payment: {
              create: {
                amount: 24900,
                paymentMethod: 'bank_transfer',
                transactionId: 'TXN_007',
                status: 'pending',
              },
            },
          },
        ],
      },
    },
    include: {
      orders: {
        include: {
          payment: true,
        },
      },
    },
  })

  const user5 = await prisma.user.create({
    data: {
      clerkId: 'clerk_user_33333',
      email: 'charlie.brown@example.com',
      role: 'USER',
      orders: {
        create: [
          {
            status: 'APPROVED',
            productId: product2.id,
            payment: {
              create: {
                amount: 29900,
                paymentMethod: 'bank_transfer',
                transactionId: 'TXN_008',
                bankReference: 'REF_112233',
                status: 'approved',
                paidAt: new Date('2024-03-10T14:20:00Z'),
                approvedAt: new Date('2024-03-11T10:15:00Z'),
              },
            },
          },
          {
            status: 'APPROVED',
            productId: product4.id,
            payment: {
              create: {
                amount: 39900,
                paymentMethod: 'bank_transfer',
                transactionId: 'TXN_009',
                bankReference: 'REF_445566',
                status: 'approved',
                paidAt: new Date('2024-03-12T08:45:00Z'),
                approvedAt: new Date('2024-03-13T16:00:00Z'),
              },
            },
          },
          {
            status: 'PENDING',
            productId: product5.id,
            payment: {
              create: {
                amount: 44900,
                paymentMethod: 'bank_transfer',
                transactionId: 'TXN_010',
                status: 'pending',
              },
            },
          },
        ],
      },
    },
    include: {
      orders: {
        include: {
          payment: true,
        },
      },
    },
  })

  console.log('Created users and orders:')
  console.log(`- ${user1.email} (${user1.role}) with ${user1.orders.length} orders`)
  console.log(`- ${user2.email} (${user2.role}) with ${user2.orders.length} orders`)
  console.log(`- ${user3.email} (${user3.role}) with ${user3.orders.length} orders`)
  console.log(`- ${user4.email} (${user4.role}) with ${user4.orders.length} orders`)
  console.log(`- ${user5.email} (${user5.role}) with ${user5.orders.length} orders`)

  // Summary statistics
  const totalUsers = await prisma.user.count()
  const totalProducts = await prisma.product.count()
  const totalOrders = await prisma.order.count()
  const totalPayments = await prisma.payment.count()
  const totalBankAccounts = await prisma.bankAccount.count()

  console.log('\n📊 Seeding Summary:')
  console.log(`✅ Users created: ${totalUsers}`)
  console.log(`✅ Products created: ${totalProducts}`)
  console.log(`✅ Orders created: ${totalOrders}`)
  console.log(`✅ Payments created: ${totalPayments}`)
  console.log(`✅ Bank accounts created: ${totalBankAccounts}`)
  console.log('\n🎉 Seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })




// // import { PrismaClient } from '@prisma/client'

// import { prisma } from "@/lib/prisma"

// // const prisma = new PrismaClient()

// async function main() {
//   console.log('Start seeding...')

//   // Create Users
//   const user1 = await prisma.user.create({
//     data: {
//       clerkId: 'clerk_user_001',
//       email: 'alice@example.com',
//       role: 'USER',
//     },
//   })

//   const user2 = await prisma.user.create({
//     data: {
//       clerkId: 'clerk_user_002',
//       email: 'bob@example.com',
//       role: 'USER',
//     },
//   })

//   const admin = await prisma.user.create({
//     data: {
//       clerkId: 'clerk_admin_001',
//       email: 'admin@example.com',
//       role: 'ADMIN',
//     },
//   })

//   console.log('Created users:', { user1, user2, admin })

//   // Create Products
//   const product1 = await prisma.product.create({
//     data: {
//       title: 'Complete Guide to TypeScript',
//       description: 'A comprehensive guide to mastering TypeScript for modern web development.',
//       price: 2999, // $29.99 in cents
//       fileUrl: 'https://example.com/files/typescript-guide.pdf',
//     },
//   })

//   const product2 = await prisma.product.create({
//     data: {
//       title: 'Prisma ORM Masterclass',
//       description: 'Learn how to use Prisma ORM effectively in production applications.',
//       price: 3999, // $39.99 in cents
//       fileUrl: 'https://example.com/files/prisma-masterclass.pdf',
//     },
//   })

//   const product3 = await prisma.product.create({
//     data: {
//       title: 'Full-Stack Next.js Course',
//       description: 'Build modern full-stack applications with Next.js, Prisma, and TypeScript.',
//       price: 4999, // $49.99 in cents
//       fileUrl: 'https://example.com/files/nextjs-course.pdf',
//     },
//   })

//   console.log('Created products:', { product1, product2, product3 })

//   // Create Orders
//   const order1 = await prisma.order.create({
//     data: {
//       status: 'APPROVED',
//       userId: user1.id,
//       productId: product1.id,
//     },
//   })

//   const order2 = await prisma.order.create({
//     data: {
//       status: 'PENDING',
//       userId: user1.id,
//       productId: product2.id,
//     },
//   })

//   const order3 = await prisma.order.create({
//     data: {
//       status: 'REJECTED',
//       userId: user2.id,
//       productId: product1.id,
//     },
//   })

//   const order4 = await prisma.order.create({
//     data: {
//       status: 'APPROVED',
//       userId: user2.id,
//       productId: product3.id,
//     },
//   })

//   const order5 = await prisma.order.create({
//     data: {
//       status: 'PENDING',
//       userId: admin.id,
//       productId: product2.id,
//     },
//   })

//   console.log('Created orders:', { order1, order2, order3, order4, order5 })

//   // Optional: Fetch and display all data with relations
//   const allUsers = await prisma.user.findMany({
//     include: {
//       orders: {
//         include: {
//           product: true,
//         },
//       },
//     },
//   })

//   console.log('All users with orders:', JSON.stringify(allUsers, null, 2))

//   console.log('Seeding finished.')
// }

// main()
//   .catch((e) => {
//     console.error('Error during seeding:', e)
//     process.exit(1)
//   })
//   .finally(async () => {
//     await prisma.$disconnect()
//   })











// // // prisma/seed.ts

// // import { prisma } from "@/lib/prisma";

// // // import { PrismaClient, Role, OrderStatus } from '@prisma/client';

// // // const prisma = new PrismaClient();

// // async function main() {
// //   console.log('🌱 Seeding database...');

// //   // Cleanup
// //   await prisma.order.deleteMany();
// //   await prisma.product.deleteMany();
// //   await prisma.user.deleteMany();

// //   // Users
// //   const admin = await prisma.user.create({
// //     data: {
// //       clerkId: 'admin_clerk_id',
// //       email: 'admin@example.com',
// //       role: Role.ADMIN,
// //     },
// //   });

// //   const user1 = await prisma.user.create({
// //     data: {
// //       clerkId: 'user1_clerk_id',
// //       email: 'user1@example.com',
// //       role: Role.USER,
// //     },
// //   });

// //   const user2 = await prisma.user.create({
// //     data: {
// //       clerkId: 'user2_clerk_id',
// //       email: 'user2@example.com',
// //       role: Role.USER,
// //     },
// //   });

// //   // Products
// //   const products = await Promise.all([
// //     prisma.product.create({
// //       data: {
// //         title: 'Next.js SaaS Starter',
// //         description: 'Complete Next.js SaaS boilerplate.',
// //         price: 4900,
// //         fileUrl: '/downloads/nextjs-saas.zip',
// //       },
// //     }),

// //     prisma.product.create({
// //       data: {
// //         title: 'Booking System Template',
// //         description: 'Multi-tenant booking system.',
// //         price: 3900,
// //         fileUrl: '/downloads/booking-system.zip',
// //       },
// //     }),

// //     prisma.product.create({
// //       data: {
// //         title: 'Digital Store Template',
// //         description: 'E-commerce store for digital products.',
// //         price: 2900,
// //         fileUrl: '/downloads/digital-store.zip',
// //       },
// //     }),

// //     prisma.product.create({
// //       data: {
// //         title: 'PDF Generator Kit',
// //         description: 'Generate downloadable PDFs.',
// //         price: 1900,
// //         fileUrl: '/downloads/pdf-generator.zip',
// //       },
// //     }),

// //     prisma.product.create({
// //       data: {
// //         title: 'Invoice SaaS',
// //         description: 'Create and manage invoices.',
// //         price: 5900,
// //         fileUrl: '/downloads/invoice-saas.zip',
// //       },
// //     }),
// //   ]);

// //   // Orders
// //   await prisma.order.createMany({
// //     data: [
// //       {
// //         userId: user1.id,
// //         productId: products[0].id,
// //         status: OrderStatus.APPROVED,
// //       },
// //       {
// //         userId: user1.id,
// //         productId: products[1].id,
// //         status: OrderStatus.PENDING,
// //       },
// //       {
// //         userId: user2.id,
// //         productId: products[2].id,
// //         status: OrderStatus.REJECTED,
// //       },
// //       {
// //         userId: user2.id,
// //         productId: products[3].id,
// //         status: OrderStatus.PENDING,
// //       },
// //     ],
// //   });

// //   console.log('✅ Seed completed');
// //   console.log({
// //     admin: admin.email,
// //     users: [user1.email, user2.email],
// //     products: products.length,
// //   });
// // }

// // main()
// //   .catch((error) => {
// //     console.error(error);
// //     process.exit(1);
// //   })
// //   .finally(async () => {
// //     await prisma.$disconnect();
// //   });



// // // import { prisma } from "@/lib/prisma";

// // // async function main() {
// // //   console.log('🌱 Starting database seeding...');

// // //   // Clear existing data (optional - for clean seeding)
// // //   console.log('🧹 Clearing existing data...');
// // //   await prisma.review.deleteMany({});
// // //   await prisma.purchase.deleteMany({});
// // //   await prisma.product.deleteMany({});
// // //   await prisma.user.deleteMany({});
// // //   console.log('✅ Existing data cleared');

// // //   // Create sample users
// // //   console.log('👥 Creating sample users...');
// // //   const users = await Promise.all([
// // //     prisma.user.upsert({
// // //       where: { id: 'user_1' },
// // //       update: {},
// // //       create: {
// // //         id: 'user_1',
// // //         email: 'john.doe@example.com',
// // //         name: 'John Doe',
// // //         image: 'https://randomuser.me/api/portraits/men/1.jpg',
// // //       },
// // //     }),
// // //     prisma.user.upsert({
// // //       where: { id: 'user_2' },
// // //       update: {},
// // //       create: {
// // //         id: 'user_2',
// // //         email: 'jane.smith@example.com',
// // //         name: 'Jane Smith',
// // //         image: 'https://randomuser.me/api/portraits/women/2.jpg',
// // //       },
// // //     }),
// // //     prisma.user.upsert({
// // //       where: { id: 'user_3' },
// // //       update: {},
// // //       create: {
// // //         id: 'user_3',
// // //         email: 'bob.johnson@example.com',
// // //         name: 'Bob Johnson',
// // //         image: 'https://randomuser.me/api/portraits/men/3.jpg',
// // //       },
// // //     }),
// // //     prisma.user.upsert({
// // //       where: { id: 'user_4' },
// // //       update: {},
// // //       create: {
// // //         id: 'user_4',
// // //         email: 'alice.williams@example.com',
// // //         name: 'Alice Williams',
// // //         image: 'https://randomuser.me/api/portraits/women/4.jpg',
// // //       },
// // //     }),
// // //     prisma.user.upsert({
// // //       where: { id: 'system' },
// // //       update: {},
// // //       create: {
// // //         id: 'system',
// // //         email: 'system@example.com',
// // //         name: 'System Admin',
// // //         image: null,
// // //       },
// // //     }),
// // //   ]);
// // //   console.log(`✅ Created ${users.length} users`);

// // //   // Create sample products
// // //   console.log('📦 Creating sample products...');
// // //   const products = await Promise.all([
// // //     prisma.product.create({
// // //       data: {
// // //         name: 'Complete Web Development Bootcamp',
// // //         description: 'Master modern web development with React, Next.js, Node.js, and TypeScript. Includes 50+ hours of video content, projects, and certification.',
// // //         price: 99.99,
// // //         fileUrl: '/downloads/web-dev-bootcamp.zip',
// // //         imageUrl: 'https://placehold.co/600x400/2563eb/white?text=Web+Development',
// // //         userId: 'user_1',
// // //       },
// // //     }),
// // //     prisma.product.create({
// // //       data: {
// // //         name: 'Advanced TypeScript Guide',
// // //         description: 'Deep dive into TypeScript features, patterns, and best practices. Learn generics, decorators, and advanced type systems.',
// // //         price: 49.99,
// // //         fileUrl: '/downloads/typescript-guide.zip',
// // //         imageUrl: 'https://placehold.co/600x400/7c3aed/white?text=TypeScript',
// // //         userId: 'user_1',
// // //       },
// // //     }),
// // //     prisma.product.create({
// // //       data: {
// // //         name: 'UI/UX Design Masterclass',
// // //         description: 'Learn UI/UX design principles, Figma, user research, and prototyping. Perfect for designers and developers.',
// // //         price: 79.99,
// // //         fileUrl: '/downloads/ui-ux-masterclass.zip',
// // //         imageUrl: 'https://placehold.co/600x400/ec4899/white?text=UI%2FUX+Design',
// // //         userId: 'user_2',
// // //       },
// // //     }),
// // //     prisma.product.create({
// // //       data: {
// // //         name: 'Python for Data Science',
// // //         description: 'Learn Python, pandas, numpy, matplotlib, and machine learning basics. Includes real-world projects.',
// // //         price: 89.99,
// // //         fileUrl: '/downloads/python-data-science.zip',
// // //         imageUrl: 'https://placehold.co/600x400/10b981/white?text=Python+Data+Science',
// // //         userId: 'user_2',
// // //       },
// // //     }),
// // //     prisma.product.create({
// // //       data: {
// // //         name: 'Mobile App Development with React Native',
// // //         description: 'Build cross-platform mobile apps with React Native, Expo, and Firebase. Includes 40+ hours of content.',
// // //         price: 94.99,
// // //         fileUrl: '/downloads/react-native-course.zip',
// // //         imageUrl: 'https://placehold.co/600x400/f59e0b/white?text=React+Native',
// // //         userId: 'user_3',
// // //       },
// // //     }),
// // //     prisma.product.create({
// // //       data: {
// // //         name: 'DevOps and Cloud Computing',
// // //         description: 'Learn Docker, Kubernetes, AWS, CI/CD pipelines, and infrastructure as code.',
// // //         price: 119.99,
// // //         fileUrl: '/downloads/devops-cloud.zip',
// // //         imageUrl: 'https://placehold.co/600x400/ef4444/white?text=DevOps+Cloud',
// // //         userId: 'user_3',
// // //       },
// // //     }),
// // //     prisma.product.create({
// // //       data: {
// // //         name: 'GraphQL from Zero to Hero',
// // //         description: 'Master GraphQL with Apollo, schema design, subscriptions, and federation.',
// // //         price: 59.99,
// // //         fileUrl: '/downloads/graphql-course.zip',
// // //         imageUrl: 'https://placehold.co/600x400/8b5cf6/white?text=GraphQL',
// // //         userId: 'user_1',
// // //       },
// // //     }),
// // //     prisma.product.create({
// // //       data: {
// // //         name: 'Database Design Mastery',
// // //         description: 'Learn SQL, database normalization, indexing, optimization, and design patterns.',
// // //         price: 69.99,
// // //         fileUrl: '/downloads/database-design.zip',
// // //         imageUrl: 'https://placehold.co/600x400/06b6d4/white?text=Database+Design',
// // //         userId: 'user_2',
// // //       },
// // //     }),
// // //   ]);
// // //   console.log(`✅ Created ${products.length} products`);

// // //   // Create sample purchases
// // //   console.log('💰 Creating sample purchases...');
  
// // //   // Use the enum values directly
// // //   const purchases = await Promise.all([
// // //     prisma.purchase.create({
// // //       data: {
// // //         userId: 'user_1',
// // //         productId: products[2].id, // UI/UX Design Masterclass
// // //         amount: 79.99,
// // //         status: 'completed',
// // //         stripeSessionId: 'session_completed_1',
// // //       },
// // //     }),
// // //     prisma.purchase.create({
// // //       data: {
// // //         userId: 'user_1',
// // //         productId: products[4].id, // Mobile App Development
// // //         amount: 94.99,
// // //         status: 'completed',
// // //         stripeSessionId: 'session_completed_2',
// // //       },
// // //     }),
// // //     prisma.purchase.create({
// // //       data: {
// // //         userId: 'user_2',
// // //         productId: products[0].id, // Web Development Bootcamp
// // //         amount: 99.99,
// // //         status: 'completed',
// // //         stripeSessionId: 'session_completed_3',
// // //       },
// // //     }),
// // //     prisma.purchase.create({
// // //       data: {
// // //         userId: 'user_2',
// // //         productId: products[1].id, // TypeScript Guide
// // //         amount: 49.99,
// // //         status: 'completed',
// // //         stripeSessionId: 'session_completed_4',
// // //       },
// // //     }),
// // //     prisma.purchase.create({
// // //       data: {
// // //         userId: 'user_3',
// // //         productId: products[0].id, // Web Development Bootcamp
// // //         amount: 99.99,
// // //         status: 'pending',
// // //         stripeSessionId: 'session_pending_1',
// // //       },
// // //     }),
// // //     prisma.purchase.create({
// // //       data: {
// // //         userId: 'user_3',
// // //         productId: products[3].id, // Python for Data Science
// // //         amount: 89.99,
// // //         status: 'completed',
// // //         stripeSessionId: 'session_completed_5',
// // //       },
// // //     }),
// // //     prisma.purchase.create({
// // //       data: {
// // //         userId: 'user_4',
// // //         productId: products[5].id, // DevOps and Cloud
// // //         amount: 119.99,
// // //         status: 'completed',
// // //         stripeSessionId: 'session_completed_6',
// // //       },
// // //     }),
// // //     prisma.purchase.create({
// // //       data: {
// // //         userId: 'user_4',
// // //         productId: products[6].id, // GraphQL Course
// // //         amount: 59.99,
// // //         status: 'failed',
// // //         stripeSessionId: 'session_failed_1',
// // //       },
// // //     }),
// // //   ]);
// // //   console.log(`✅ Created ${purchases.length} purchases`);

// // //   // Create sample reviews
// // //   console.log('⭐ Creating sample reviews...');
// // //   const reviews = await Promise.all([
// // //     prisma.review.create({
// // //       data: {
// // //         userId: 'user_1',
// // //         productId: products[2].id,
// // //         rating: 5,
// // //         comment: 'Excellent course! The instructor explains concepts very clearly. Highly recommended!',
// // //       },
// // //     }),
// // //     prisma.review.create({
// // //       data: {
// // //         userId: 'user_1',
// // //         productId: products[4].id,
// // //         rating: 4,
// // //         comment: 'Great content, but some parts are a bit outdated. Still very useful.',
// // //       },
// // //     }),
// // //     prisma.review.create({
// // //       data: {
// // //         userId: 'user_2',
// // //         productId: products[0].id,
// // //         rating: 5,
// // //         comment: 'Best web development course I have taken! Worth every penny.',
// // //       },
// // //     }),
// // //     prisma.review.create({
// // //       data: {
// // //         userId: 'user_2',
// // //         productId: products[1].id,
// // //         rating: 5,
// // //         comment: 'Finally someone who explains TypeScript properly! Amazing resource.',
// // //       },
// // //     }),
// // //     prisma.review.create({
// // //       data: {
// // //         userId: 'user_3',
// // //         productId: products[0].id,
// // //         rating: 4,
// // //         comment: 'Great course, the projects are very practical.',
// // //       },
// // //     }),
// // //     prisma.review.create({
// // //       data: {
// // //         userId: 'user_3',
// // //         productId: products[3].id,
// // //         rating: 5,
// // //         comment: 'Perfect for beginners! The exercises really help solidify concepts.',
// // //       },
// // //     }),
// // //     prisma.review.create({
// // //       data: {
// // //         userId: 'user_4',
// // //         productId: products[5].id,
// // //         rating: 5,
// // //         comment: 'Comprehensive DevOps course. The Kubernetes section is gold!',
// // //       },
// // //     }),
// // //     prisma.review.create({
// // //       data: {
// // //         userId: 'user_4',
// // //         productId: products[7].id,
// // //         rating: 3,
// // //         comment: 'Good content but could use more advanced examples.',
// // //       },
// // //     }),
// // //   ]);
// // //   console.log(`✅ Created ${reviews.length} reviews`);

// // //   // Display statistics
// // //   console.log('\n📊 Database Seeding Statistics:');
// // //   console.log('═'.repeat(50));
// // //   console.log(`👥 Users: ${users.length}`);
// // //   console.log(`📦 Products: ${products.length}`);
// // //   console.log(`💰 Purchases: ${purchases.length}`);
// // //   console.log(`⭐ Reviews: ${reviews.length}`);
// // //   console.log('═'.repeat(50));

// // //   // Calculate some metrics
// // //   const totalRevenue = purchases
// // //     .filter(p => p.status === 'completed')
// // //     .reduce((sum, p) => sum + p.amount, 0);
  
// // //   const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  
// // //   console.log('\n📈 Summary Metrics:');
// // //   console.log(`💵 Total Revenue: $${totalRevenue.toFixed(2)}`);
// // //   console.log(`⭐ Average Rating: ${averageRating.toFixed(1)}/5`);
// // //   console.log(`🟢 Completed Purchases: ${purchases.filter(p => p.status === 'completed').length}`);
// // //   console.log(`🟡 Pending Purchases: ${purchases.filter(p => p.status === 'pending').length}`);
// // //   console.log(`🔴 Failed Purchases: ${purchases.filter(p => p.status === 'failed').length}`);
  
// // //   console.log('\n🎉 Database seeding completed successfully!');
// // // }

// // // main()
// // //   .catch((e) => {
// // //     console.error('❌ Seeding failed with error:', e);
// // //     process.exit(1);
// // //   })
// // //   .finally(async () => {
// // //     await prisma.$disconnect();
// // //   });





// // // import { prisma } from "@/lib/prisma";



// // // async function main() {
// // //   console.log("🌱 Seeding products...");

// // //   const products = [
// // //     {
// // //       title: "Next.js SaaS Starter Kit",
// // //       slug: "nextjs-saas-starter-kit",
// // //       description:
// // //         "A production-ready SaaS starter built with Next.js 16, Prisma, Clerk, and Stripe alternative support for Pakistan payments.",
// // //       price: 4999,
// // //       fileKey: "products/nextjs-saas-starter-kit.zip",
// // //       thumbnail: "/seed/saas-starter.png",
// // //     },
// // //     {
// // //       title: "Digital Product Store Boilerplate",
// // //       slug: "digital-product-store-boilerplate",
// // //       description:
// // //         "Complete digital store system with cart, checkout flow, and secure downloads using signed URLs.",
// // //       price: 3999,
// // //       fileKey: "products/digital-store-boilerplate.zip",
// // //       thumbnail: "/seed/digital-store.png",
// // //     },
// // //     {
// // //       title: "Plumber Booking SaaS Template",
// // //       slug: "plumber-booking-saas-template",
// // //       description:
// // //         "Multi-tenant booking system SaaS for service businesses like plumbers, electricians, and technicians.",
// // //       price: 5999,
// // //       fileKey: "products/plumber-booking-saas.zip",
// // //       thumbnail: "/seed/booking-saas.png",
// // //     },
// // //     {
// // //       title: "React Admin Dashboard UI Kit",
// // //       slug: "react-admin-dashboard-ui-kit",
// // //       description:
// // //         "Modern admin dashboard UI with charts, tables, authentication layout, and reusable components.",
// // //       price: 2999,
// // //       fileKey: "products/admin-dashboard-ui-kit.zip",
// // //       thumbnail: "/seed/admin-ui.png",
// // //     },
// // //     {
// // //       title: "Pakistan Payments Integration Pack",
// // //       slug: "pakistan-payments-integration-pack",
// // //       description:
// // //         "Prebuilt integration for JazzCash, Easypaisa, and Raast payment flows with webhook handling.",
// // //       price: 3499,
// // //       fileKey: "products/pakistan-payments-pack.zip",
// // //       thumbnail: "/seed/payments-pack.png",
// // //     },
// // //   ];

// // //   for (const product of products) {
// // //     await prisma.product.upsert({
// // //       where: { slug: product.slug },
// // //       update: {
// // //         title: product.title,
// // //         description: product.description,
// // //         price: product.price,
// // //         fileKey: product.fileKey,
// // //         thumbnail: product.thumbnail,
// // //       },
// // //       create: product,
// // //     });
// // //   }

// // //   console.log(`✅ Seeded ${products.length} products successfully`);
// // // }

// // // main()
// // //   .catch((e) => {
// // //     console.error("❌ Seed error:", e);
// // //     process.exit(1);
// // //   })
// // //   .finally(async () => {
// // //     await prisma.$disconnect();
// // //   });










// // // // // prisma/seed.ts

// // // // // import { PrismaClient } from "@/lib/generated/prisma/client";
// // // // import { prisma } from "@/lib/prisma";

// // // // // import { PrismaClient } from '../src/generated/prisma';

// // // // // const prisma = new PrismaClient();

// // // // async function main() {
// // // //   console.log('🌱 Starting database seed...');

// // // //   // Clean existing data
// // // //   await prisma.purchase.deleteMany();
// // // //   await prisma.product.deleteMany();

// // // //   // Seed products
// // // //   await prisma.product.createMany({
// // // //     data: [
// // // //       {
// // // //         title: 'Social Media Growth Kit',
// // // //         description:
// // // //           '30 Instagram post templates, 10 carousel templates, 20 reel scripts, 100 viral hooks, and a complete content calendar.',
// // // //         price: 1999, // $19.99
// // // //         fileUrl: '/downloads/social-media-growth-kit.zip',
// // // //         thumbnail: '/products/social-media-growth-kit.jpg',
// // // //       },
// // // //       {
// // // //         title: 'Instagram Carousel Bundle',
// // // //         description:
// // // //           '50 high-converting Instagram carousel templates designed for engagement and lead generation.',
// // // //         price: 1499,
// // // //         fileUrl: '/downloads/instagram-carousel-bundle.zip',
// // // //         thumbnail: '/products/carousel-bundle.jpg',
// // // //       },
// // // //       {
// // // //         title: '100 Viral Hook Bank',
// // // //         description:
// // // //           '100 proven hooks for Instagram, LinkedIn, TikTok, YouTube Shorts, and X.',
// // // //         price: 999,
// // // //         fileUrl: '/downloads/viral-hook-bank.zip',
// // // //         thumbnail: '/products/viral-hooks.jpg',
// // // //       },
// // // //       {
// // // //         title: 'Canva Business Templates Pack',
// // // //         description:
// // // //           'Editable Canva templates for promotions, announcements, testimonials, and educational posts.',
// // // //         price: 2499,
// // // //         fileUrl: '/downloads/canva-business-pack.zip',
// // // //         thumbnail: '/products/canva-pack.jpg',
// // // //       },
// // // //       {
// // // //         title: 'LinkedIn Authority Content Kit',
// // // //         description:
// // // //           'Professional LinkedIn templates, post frameworks, content calendar, and lead-generation scripts.',
// // // //         price: 1799,
// // // //         fileUrl: '/downloads/linkedin-authority-kit.zip',
// // // //         thumbnail: '/products/linkedin-kit.jpg',
// // // //       },
// // // //       {
// // // //         title: 'Reels & TikTok Script Library',
// // // //         description:
// // // //           '200 short-form video scripts optimized for engagement and conversions.',
// // // //         price: 1299,
// // // //         fileUrl: '/downloads/reels-script-library.zip',
// // // //         thumbnail: '/products/reels-library.jpg',
// // // //       },
// // // //       {
// // // //         title: '30-Day Content Calendar',
// // // //         description:
// // // //           'A complete month of ready-to-post content ideas for businesses, creators, and agencies.',
// // // //         price: 799,
// // // //         fileUrl: '/downloads/content-calendar.zip',
// // // //         thumbnail: '/products/content-calendar.jpg',
// // // //       },
// // // //       {
// // // //         title: 'Agency Social Media Bundle',
// // // //         description:
// // // //           'Everything an agency needs: templates, hooks, scripts, calendars, client onboarding docs, and reporting sheets.',
// // // //         price: 4999,
// // // //         fileUrl: '/downloads/agency-bundle.zip',
// // // //         thumbnail: '/products/agency-bundle.jpg',
// // // //       },
// // // //     ],
// // // //   });

// // // //   const count = await prisma.product.count();

// // // //   console.log(`✅ Seed completed successfully.`);
// // // //   console.log(`📦 Created ${count} products.`);
// // // // }

// // // // main()
// // // //   .catch((error) => {
// // // //     console.error('❌ Seed failed');
// // // //     console.error(error);
// // // //     process.exit(1);
// // // //   })
// // // //   .finally(async () => {
// // // //     await prisma.$disconnect();
// // // //   });












// // // // // import { PrismaClient, Prisma } from "../app/generated/prisma/client";
// // // // // import { PrismaPg } from "@prisma/adapter-pg";
// // // // // import "dotenv/config";

// // // // // const adapter = new PrismaPg({
// // // // //   connectionString: process.env.DATABASE_URL,
// // // // // });

// // // // // const prisma = new PrismaClient({
// // // // //   adapter,
// // // // // });

// // // // // const userData: Prisma.UserCreateInput[] = [
// // // // //   {
// // // // //     name: "Alice",
// // // // //     email: "alice@prisma.io",
// // // // //     posts: {
// // // // //       create: [
// // // // //         {
// // // // //           title: "Join the Prisma Discord",
// // // // //           content: "https://pris.ly/discord",
// // // // //           published: true,
// // // // //         },
// // // // //         {
// // // // //           title: "Prisma on YouTube",
// // // // //           content: "https://pris.ly/youtube",
// // // // //         },
// // // // //       ],
// // // // //     },
// // // // //   },
// // // // //   {
// // // // //     name: "Bob",
// // // // //     email: "bob@prisma.io",
// // // // //     posts: {
// // // // //       create: [
// // // // //         {
// // // // //           title: "Follow Prisma on Twitter",
// // // // //           content: "https://www.twitter.com/prisma",
// // // // //           published: true,
// // // // //         },
// // // // //       ],
// // // // //     },
// // // // //   },
// // // // // ];

// // // // // export async function main() {
// // // // //   for (const u of userData) {
// // // // //     await prisma.user.create({ data: u });
// // // // //   }
// // // // // }

// // // // // main();

// // // // // //////////////////////////////////////////////////////
// // // // // // await prisma.product.createMany({
// // // // // //   data: [
// // // // // //     {
// // // // // //       title: "Social Media Growth Kit",
// // // // // //       description: "30 Instagram templates + reels + hooks",
// // // // // //       price: 1999,
// // // // // //       fileUrl: "/files/social-media-kit.zip",
// // // // // //     },
// // // // // //     {
// // // // // //       title: "Hook Bank Pack",
// // // // // //       description: "100 viral hooks for Instagram & TikTok",
// // // // // //       price: 999,
// // // // // //       fileUrl: "/files/hooks.zip",
// // // // // //     },
// // // // // //   ],
// // // // // // });