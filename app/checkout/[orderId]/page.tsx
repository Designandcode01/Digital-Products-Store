'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import ManualPaymentModal from './ManualPaymentModal';

interface OrderDetails {
  id: string;
  status: string;
  product: {
    id: string;
    title: string;
    description: string;
    price: number;
    fileUrl: string;
  };
  user: {
    email: string;
  };
  createdAt: string;
}

export default function CheckoutPage() {
  const [showPayment, setShowPayment] = useState(false);
  const { orderId } = useParams();
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchOrder() {
      try {
        setLoading(true);
        setError(null);
        
        const res = await fetch(`/api/order/${orderId}`);
        
        if (!res.ok) {
          if (res.status === 404) {
            throw new Error('Order not found.');
          } else if (res.status === 401) {
            throw new Error('Please log in to view this order.');
          } else {
            throw new Error(`Failed to fetch order: ${res.status}`);
          }
        }
        
        const data = await res.json();
        
        if (data.success && data.order) {
          setOrder(data.order);
        } else {
          throw new Error(data.error || 'Failed to load order');
        }
      } catch (error) {
        console.error('Error fetching order:', error);
        setError(error instanceof Error ? error.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    }

    if (orderId) {
      fetchOrder();
    }
  }, [orderId]);

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    // Refresh order data to show updated status
    window.location.reload();
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          <p className="mt-2">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h2 className="text-red-800 font-semibold mb-2">Error</h2>
          <p className="text-red-600">{error}</p>
          <button 
            onClick={() => window.location.href = '/'}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800">Order not found</p>
          <button 
            onClick={() => window.location.href = '/'}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
        
        <div className="border-b pb-4 mb-4">
          <p className="text-gray-600 text-sm">Order ID: {order.id}</p>
          <p className="text-gray-600 text-sm">Status: 
            <span className={`ml-2 px-2 py-1 rounded text-xs ${
              order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
              order.status === 'PAID' ? 'bg-blue-100 text-blue-800' :
              order.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
              'bg-red-100 text-red-800'
            }`}>
              {order.status}
            </span>
          </p>
          <p className="text-gray-600 text-sm">
            Created: {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>
        
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Product Details</h3>
          <p className="text-gray-800 font-medium">{order.product.title}</p>
          <p className="text-gray-600 text-sm mt-1">{order.product.description}</p>
          <p className="text-lg font-bold mt-2">PKR {order.product.price.toLocaleString()}</p>
        </div>
        
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Customer Information</h3>
          <p className="text-gray-600">{order.user.email}</p>
        </div>
      </div>
      
      <div className="flex gap-4">
        <button
          onClick={() => setShowPayment(true)}
          className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Proceed to Payment
        </button>
        
        <button 
          className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
          onClick={() => window.history.back()}
        >
          Back
        </button>
      </div>

      {showPayment && (
        <ManualPaymentModal
          orderId={order.id}
          amount={order.product.price}
          productTitle={order.product.title}
          onClose={() => setShowPayment(false)}
          // onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}