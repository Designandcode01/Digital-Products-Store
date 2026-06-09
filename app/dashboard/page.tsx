// app/dashboard/page.tsx
'use client';

import { useUser } from '@clerk/nextjs';
import { useEffect, useState } from 'react';

interface OrderWithDetails {
  id: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  product: {
    title: string;
    price: number;
    fileUrl: string;
  };
  payment: {
    id: string;
    status: string;
    amount: number;
    transactionId: string | null;
    bankReference: string | null;
    adminNotes: string | null;
    approvedAt: string | null;
  } | null;
}

export default function DashboardPage() {
  const { user, isLoaded } = useUser();
  const [orders, setOrders] = useState<OrderWithDetails[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/user/orders');
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getOrderStatusBadge = (status: string) => {
    const badges = {
      'PENDING': 'bg-yellow-100 text-yellow-800',
      'COMPLETED': 'bg-green-100 text-green-800',
      'CANCELLED': 'bg-red-100 text-red-800'
    };
    return badges[status as keyof typeof badges] || 'bg-gray-100 text-gray-800';
  };

  const getPaymentStatusBadge = (status: string | null) => {
    if (!status) return 'bg-gray-100 text-gray-800';
    const badges = {
      'pending': 'bg-yellow-100 text-yellow-800',
      'completed': 'bg-green-100 text-green-800',
      'failed': 'bg-red-100 text-red-800'
    };
    return badges[status as keyof typeof badges] || 'bg-gray-100 text-gray-800';
  };

  if (!isLoaded || loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-gray-500">Loading your orders...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
        <p className="text-gray-600 mt-2">Welcome back, {user?.fullName || user?.emailAddresses[0]?.emailAddress}</p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-500 mb-4">You haven t placed any orders yet.</p>
          <a href="/products" className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Browse Products →
          </a>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
              {/* Order Header */}
              <div className="bg-gray-50 px-6 py-4 border-b">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <div>
                    <p className="text-sm text-gray-600">Order #{order.id.slice(-8)}</p>
                    <p className="text-xs text-gray-500">
                      Placed on {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getOrderStatusBadge(order.status)}`}>
                      Order: {order.status}
                    </span>
                    {order.payment && (
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPaymentStatusBadge(order.payment.status)}`}>
                        Payment: {order.payment.status}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Order Body */}
              <div className="px-6 py-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">{order.product.title}</h3>
                    <p className="text-2xl font-bold text-gray-900 mt-1">₹{order.product.price}</p>
                  </div>
                </div>

                {/* Payment Details */}
                {order.payment && (
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <p className="font-medium text-gray-700 mb-2">Payment Details</p>
                    <div className="space-y-1 text-sm">
                      {order.payment.transactionId && (
                        <p><span className="text-gray-600">Transaction ID:</span> <span className="font-mono">{order.payment.transactionId}</span></p>
                      )}
                      {order.payment.bankReference && (
                        <p><span className="text-gray-600">Bank Reference:</span> <span className="font-mono">{order.payment.bankReference}</span></p>
                      )}
                      {order.payment.approvedAt && (
                        <p><span className="text-gray-600">Approved on:</span> {new Date(order.payment.approvedAt).toLocaleString()}</p>
                      )}
                      {order.payment.adminNotes && (
                        <div className="mt-2 pt-2 border-t border-gray-200">
                          <p className="text-gray-600">Admin Note:</p>
                          <p className="text-sm text-gray-700 mt-1">{order.payment.adminNotes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                {order.status === 'COMPLETED' && (
                  <a
                    href={order.product.fileUrl}
                    download
                    className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                  >
                    📥 Download Product
                  </a>
                )}

                {order.status === 'PENDING' && (
                  <div className="text-sm text-yellow-600 bg-yellow-50 p-3 rounded-lg">
                    ⏳ Your payment is pending verification. We ll notify you once it s approved.
                  </div>
                )}

                {order.status === 'CANCELLED' && (
                  <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                    ❌ This order was cancelled. Please contact support if you have questions.
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}