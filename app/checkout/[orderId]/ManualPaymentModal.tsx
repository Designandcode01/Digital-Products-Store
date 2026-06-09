'use client';

import { useState } from 'react';

interface ManualPaymentModalProps {
  orderId: string;
  amount: number;
  productTitle: string;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function ManualPaymentModal({ 
  orderId, 
  amount, 
  productTitle, 
  onClose,
  onSuccess 
}: ManualPaymentModalProps) {
  const [transactionId, setTransactionId] = useState('');
  const [bankReference, setBankReference] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Function to clean input values
  const cleanInput = (value: string): string => {
    return value
      .trim()
      // Remove common prefixes
      .replace(/^(Transaction ID:|Bank Reference:|TRX ID:|Ref:|Reference:)\s*/i, '')
      // Remove quotes
      .replace(/^['"]|['"]$/g, '')
      // Remove extra spaces
      .replace(/\s+/g, ' ')
      .trim();
  };

  const handleTransactionIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const cleanedValue = cleanInput(rawValue);
    setTransactionId(cleanedValue);
  };

  const handleBankReferenceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const cleanedValue = cleanInput(rawValue);
    setBankReference(cleanedValue);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Clean values one more time before submission
    const cleanTransactionId = cleanInput(transactionId);
    const cleanBankReference = cleanInput(bankReference);
    
    // Validate inputs
    if (!cleanTransactionId) {
      setError('Transaction ID is required');
      return;
    }
    
    if (!cleanBankReference) {
      setError('Bank Reference Number is required');
      return;
    }
    
    setIsSubmitting(true);
    setError(null);
    
    const paymentData = {
      orderId: orderId,
      transactionId: cleanTransactionId,
      bankReference: cleanBankReference
    };
    
    console.log('Submitting clean payment data:', paymentData);
    
    try {
      const response = await fetch('/api/payment/manual-submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData),
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit payment');
      }
      
      setSuccess(true);
      
      setTimeout(() => {
        if (onSuccess) {
          onSuccess();
        }
        onClose();
      }, 2000);
      
    } catch (err) {
      console.error('Submission error:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Quick fill with clean mock data
  const fillMockData = () => {
    setTransactionId('TXN1234567890');
    setBankReference('REF123456789');
  };

  const bankDetails = {
    bankName: 'Bank Alfalah',
    accountTitle: 'PakExpo Global',
    accountNumber: '1234-567890-01',
    iban: 'PK45 ALFH 1234 5678 9012 3456',
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {!success ? (
          <>
            <div className="p-6 border-b">
              <h2 className="text-2xl font-bold">Manual Payment Instructions</h2>
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Order Summary</h3>
                <p className="text-sm text-gray-600">Product: {productTitle}</p>
                <p className="text-lg font-bold text-blue-600 mt-1">
                  Amount: PKR {amount.toLocaleString()}
                </p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-semibold mb-3 text-blue-900">Bank Transfer Details</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Bank:</span> {bankDetails.bankName}</p>
                  <p><span className="font-medium">Account Title:</span> {bankDetails.accountTitle}</p>
                  <p><span className="font-medium">Account Number:</span> {bankDetails.accountNumber}</p>
                  <p><span className="font-medium">IBAN:</span> {bankDetails.iban}</p>
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-medium">
                      Transaction ID <span className="text-red-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={fillMockData}
                      className="text-xs text-blue-600 hover:text-blue-800"
                    >
                      📝 Fill Mock Data
                    </button>
                  </div>
                  <input
                    type="text"
                    value={transactionId}
                    onChange={handleTransactionIdChange}
                    placeholder="e.g., TXN1234567890"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Enter only the transaction ID number
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Bank Reference Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={bankReference}
                    onChange={handleBankReferenceChange}
                    placeholder="e.g., REF123456789"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Enter only the reference number from your bank
                  </p>
                </div>
                
                {error && (
                  <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm">
                    {error}
                  </div>
                )}
                
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Payment'}
                  </button>
                </div>
              </form>
            </div>
          </>
        ) : (
          <div className="p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Payment Submitted!</h3>
            <p className="text-gray-600">
              Your payment information has been submitted successfully.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}









// // app/components/ManualPaymentModal.tsx
// 'use client';

// import { useState } from 'react';

// interface ManualPaymentModalProps {
//   orderId: string;
//   amount: number;
//   productTitle: string;
//   onClose: () => void;
//   onSuccess?: () => void;
// }

// export default function ManualPaymentModal({ 
//   orderId, 
//   amount, 
//   productTitle, 
//   onClose,
//   onSuccess 
// }: ManualPaymentModalProps) {
//   const [transactionId, setTransactionId] = useState('');
//   const [bankReference, setBankReference] = useState('');
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [success, setSuccess] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     // Validate inputs
//     if (!transactionId.trim()) {
//       setError('Transaction ID is required');
//       return;
//     }
    
//     if (!bankReference.trim()) {
//       setError('Bank Reference Number is required');
//       return;
//     }
    
//     setIsSubmitting(true);
//     setError(null);
    
//     // Create the correct request body structure
//     const paymentData = {
//       orderId: orderId,
//       transactionId: transactionId.trim(),
//       bankReference: bankReference.trim()
//     };
    
//     console.log('Submitting payment:', paymentData);
    
//     try {
//       const response = await fetch('/api/payment/manual-submit', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(paymentData),
//       });
      
//       const result = await response.json();
//       console.log('Response:', result);
      
//       if (!response.ok) {
//         throw new Error(result.error || 'Failed to submit payment');
//       }
      
//       // Success
//       setSuccess(true);
      
//       // Call onSuccess callback after 2 seconds
//       setTimeout(() => {
//         if (onSuccess) {
//           onSuccess();
//         }
//         onClose();
//       }, 2000);
      
//     } catch (err) {
//       console.error('Submission error:', err);
//       setError(err instanceof Error ? err.message : 'An error occurred');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   // Get bank account details (you can fetch this from an API)
//   const bankDetails = {
//     bankName: 'Bank Alfalah',
//     accountTitle: 'PakExpo Global',
//     accountNumber: '1234-567890-01',
//     iban: 'PK45 ALFH 1234 5678 9012 3456',
//     branchCode: '0123'
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
//         {!success ? (
//           <>
//             <div className="p-6 border-b">
//               <h2 className="text-2xl font-bold">Manual Payment Instructions</h2>
//               <button
//                 onClick={onClose}
//                 className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
//               >
//                 ✕
//               </button>
//             </div>
            
//             <div className="p-6 space-y-6">
//               {/* Order Summary */}
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h3 className="font-semibold mb-2">Order Summary</h3>
//                 <p className="text-sm text-gray-600">Product: {productTitle}</p>
//                 <p className="text-lg font-bold text-blue-600 mt-1">
//                   Amount: PKR {amount.toLocaleString()}
//                 </p>
//               </div>
              
//               {/* Bank Details */}
//               <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
//                 <h3 className="font-semibold mb-3 text-blue-900">Bank Transfer Details</h3>
//                 <div className="space-y-2 text-sm">
//                   <p><span className="font-medium">Bank:</span> {bankDetails.bankName}</p>
//                   <p><span className="font-medium">Account Title:</span> {bankDetails.accountTitle}</p>
//                   <p><span className="font-medium">Account Number:</span> {bankDetails.accountNumber}</p>
//                   <p><span className="font-medium">IBAN:</span> {bankDetails.iban}</p>
//                   <p><span className="font-medium">Branch Code:</span> {bankDetails.branchCode}</p>
//                 </div>
//                 <div className="mt-3 pt-3 border-t border-blue-200">
//                   <p className="text-sm text-blue-800">
//                     ⚠️ Please use your Order ID as reference when making the transfer
//                   </p>
//                 </div>
//               </div>
//               {/* //////////////////////////////////////////////
//               // In your ManualPaymentModal, update the onChange handlers:
// <input
//   type="text"
//   value={transactionId}
//   onChange={(e) => setTransactionId(e.target.value.replace(/^(Transaction ID:\s*)/i, ''))}
//   placeholder="e.g., TXN1234567890"
// />

// <input
//   type="text"
//   value={bankReference}
//   onChange={(e) => setBankReference(e.target.value.replace(/^(Bank Reference:\s*)/i, ''))}
//   placeholder="e.g., REF123456789"
// />
//               //////////////////////////////////////////////////////// */}
              
//               {/* Payment Form */}
//               <form onSubmit={handleSubmit} className="space-y-4">
//                 <div>
//                   <label className="block text-sm font-medium mb-1">
//                     Transaction ID <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     value={transactionId}
//                     // onChange={(e) => setTransactionId(e.target.value)}
//                     onChange={(e) => setTransactionId(e.target.value.replace(/^(Transaction ID:\s*)/i, ''))}
//                     placeholder="e.g., TXN1234567890"
//                     className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     required
//                   />
//                   <p className="text-xs text-gray-500 mt-1">
//                     The transaction ID from your bank transfer confirmation
//                   </p>
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium mb-1">
//                     Bank Reference Number <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     value={bankReference}
//                     // onChange={(e) => setBankReference(e.target.value)}
//                     onChange={(e) => setBankReference(e.target.value.replace(/^(Bank Reference:\s*)/i, ''))}
//                     placeholder="e.g., REF123456789"
//                     className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     required
//                   />
//                   <p className="text-xs text-gray-500 mt-1">
//                     The reference number from your bank transfer
//                   </p>
//                 </div>
                
//                 {error && (
//                   <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm">
//                     {error}
//                   </div>
//                 )}
                
//                 <div className="flex gap-3 pt-4">
//                   <button
//                     type="button"
//                     onClick={onClose}
//                     className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50 transition"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
//                   >
//                     {isSubmitting ? 'Submitting...' : 'Submit Payment'}
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </>
//         ) : (
//           <div className="p-6 text-center">
//             <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//               <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//               </svg>
//             </div>
//             <h3 className="text-xl font-semibold mb-2">Payment Submitted!</h3>
//             <p className="text-gray-600">
//               Your payment information has been submitted successfully. Our team will verify it and update your order status soon.
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }






// // 'use client';

// // import { useState, useEffect } from 'react';
// // import { useRouter } from 'next/navigation';

// // interface BankAccount {
// //   bankName: string;
// //   accountTitle: string;
// //   accountNumber: string;
// //   iban?: string;
// //   branchCode?: string;
// // }

// // interface ManualPaymentModalProps {
// //   orderId: string;
// //   amount: number;
// //   productTitle: string;
// //   onClose: () => void;
// // }

// // export default function ManualPaymentModal({ 
// //   orderId, 
// //   amount, 
// //   productTitle, 
// //   onClose 
// // }: ManualPaymentModalProps) {
// //   const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([]);
// //   const [transactionId, setTransactionId] = useState('');
// //   const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
// //   const [loading, setLoading] = useState(false);
// //   const [submitted, setSubmitted] = useState(false);
// //   const router = useRouter();

// //   useEffect(() => {
// //     fetchBankAccounts();
// //   }, []);

// //   const fetchBankAccounts = async () => {
// //     try {
// //       const response = await fetch('/api/bank-account');
// //       const data = await response.json();
// //       if (data.success) {
// //         setBankAccounts(data.accounts);
// //       }
// //     } catch (error) {
// //       console.error('Error fetching bank accounts:', error);
// //     }
// //   };

// //   const handleSubmitPayment = async (e: React.FormEvent) => {
// //     e.preventDefault();
    
// //     if (!transactionId.trim()) {
// //       alert('Please enter the transaction ID/reference number');
// //       return;
// //     }

// //     setLoading(true);
    
// //     try {
// //       const response = await fetch('/api/payment/manual-submit', {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify({
// //           orderId,
// //           transactionId,
// //           paymentMethod,
// //           amount
// //         })
// //       });
      
// //       const data = await response.json();
      
// //       if (data.success) {
// //         setSubmitted(true);
// //         // Redirect to orders page after 3 seconds
// //         setTimeout(() => {
// //           router.push('/dashboard/orders');
// //         }, 3000);
// //       } else {
// //         alert(data.error || 'Failed to submit payment details');
// //       }
// //     } catch (error) {
// //       console.error('Error submitting payment:', error);
// //       alert('Failed to submit payment details. Please try again.');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (submitted) {
// //     return (
// //       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
// //         <div className="bg-white rounded-lg p-8 max-w-md w-full text-center">
// //           <div className="text-green-600 text-6xl mb-4">✓</div>
// //           <h2 className="text-2xl font-bold mb-2">Payment Details Submitted!</h2>
// //           <p className="text-gray-600 mb-4">
// //             Your payment information has been submitted. Our team will verify and approve your order within 24-48 hours.
// //           </p>
// //           <p className="text-sm text-gray-500">
// //             You will receive an email confirmation once approved. You can also check your order status in the dashboard.
// //           </p>
// //           <div className="animate-pulse text-blue-600 mt-4">Redirecting to orders...</div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
// //       <div className="bg-white rounded-lg p-8 max-w-2xl w-full my-8 max-h-[90vh] overflow-y-auto">
// //         <div className="flex justify-between items-center mb-4">
// //           <h2 className="text-2xl font-bold">Manual Bank Transfer</h2>
// //           <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
// //             ✕
// //           </button>
// //         </div>
        
// //         <div className="mb-6">
// //           <p className="text-gray-600">Product: <strong>{productTitle}</strong></p>
// //           <p className="text-2xl font-bold text-blue-600 mt-2">
// //             Total Amount: PKR {amount.toLocaleString()}
// //           </p>
// //         </div>

// //         <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
// //           <h3 className="font-semibold text-yellow-800 mb-2">⚠️ Important Instructions</h3>
// //           <ul className="text-sm text-yellow-700 space-y-1">
// //             <li>• Make payment to any of the bank accounts below</li>
// //             <li>• Use your Order ID <strong>{orderId}</strong> as reference</li>
// //             <li>• Keep transaction ID/screenshot for verification</li>
// //             <li>• Orders are approved within 24-48 hours after payment confirmation</li>
// //             <li>• You will get download access once approved</li>
// //           </ul>
// //         </div>

// //         <div className="mb-6">
// //           <h3 className="font-semibold text-lg mb-3">Bank Account Details</h3>
// //           <div className="space-y-4">
// //             {bankAccounts.map((account, index) => (
// //               <div key={index} className="bg-gray-50 rounded-lg p-4 border">
// //                 <p className="font-semibold text-blue-600">{account.bankName}</p>
// //                 <p className="text-sm mt-2">
// //                   <span className="text-gray-600">Account Title:</span> {account.accountTitle}
// //                 </p>
// //                 <p className="text-sm">
// //                   <span className="text-gray-600">Account Number:</span> 
// //                   <span className="font-mono ml-2">{account.accountNumber}</span>
// //                 </p>
// //                 {account.iban && (
// //                   <p className="text-sm">
// //                     <span className="text-gray-600">IBAN:</span> 
// //                     <span className="font-mono text-xs ml-2">{account.iban}</span>
// //                   </p>
// //                 )}
// //                 {account.branchCode && (
// //                   <p className="text-sm">
// //                     <span className="text-gray-600">Branch Code:</span> {account.branchCode}
// //                   </p>
// //                 )}
// //                 <button
// //                   onClick={() => {
// //                     navigator.clipboard.writeText(account.accountNumber);
// //                     alert('Account number copied!');
// //                   }}
// //                   className="mt-2 text-xs text-blue-600 hover:text-blue-800"
// //                 >
// //                   Copy Account Number
// //                 </button>
// //               </div>
// //             ))}
// //           </div>
// //         </div>

// //         <form onSubmit={handleSubmitPayment}>
// //           <div className="mb-4">
// //             <label className="block text-gray-700 font-semibold mb-2">
// //               Payment Method
// //             </label>
// //             <select
// //               value={paymentMethod}
// //               onChange={(e) => setPaymentMethod(e.target.value)}
// //               className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
// //               required
// //             >
// //               <option value="bank_transfer">Bank Transfer</option>
// //               <option value="easypaisa">Easypaisa</option>
// //               <option value="jazzcash">JazzCash</option>
// //             </select>
// //           </div>

// //           <div className="mb-4">
// //             <label className="block text-gray-700 font-semibold mb-2">
// //               Transaction ID / Reference Number <span className="text-red-500">*</span>
// //             </label>
// //             <input
// //               type="text"
// //               value={transactionId}
// //               onChange={(e) => setTransactionId(e.target.value)}
// //               placeholder="Enter the transaction ID from your bank app"
// //               className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
// //               required
// //             />
// //             <p className="text-xs text-gray-500 mt-1">
// //               You can find this in your banking app after making the transfer
// //             </p>
// //           </div>

// //           <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
// //             <p className="text-sm text-blue-800">
// //               💡 <strong>After payment:</strong> Enter the transaction ID above and submit. 
// //               Our team will verify your payment and approve your order within 24-48 hours.
// //               You can track the status in your orders dashboard.
// //             </p>
// //           </div>

// //           <div className="flex gap-3">
// //             <button
// //               type="submit"
// //               disabled={loading}
// //               className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition disabled:opacity-50"
// //             >
// //               {loading ? 'Submitting...' : 'Submit Payment Details'}
// //             </button>
// //             <button
// //               type="button"
// //               onClick={onClose}
// //               className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
// //             >
// //               Cancel
// //             </button>
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // }