import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SelectedProduct } from '../types';

const TransactionReceipt = () => {
  const navigate = useNavigate();
  const [selectedProducts] = useState<SelectedProduct[]>([
    { id: '1', name: 'NPK 6kgs', price: 1000, quantity: 1, total: 1000, deduction: 800 },
    { id: '2', name: 'Green Grams', price: 400, quantity: 2, total: 800, deduction: 600 },
  ]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg">
        {/* Header */}
        <div className="bg-coop-green text-white px-8 py-4">
          <h1 className="text-2xl font-bold">Transaction Receipt</h1>
        </div>

        {/* Logos */}
        <div className="flex justify-end items-center gap-6 px-8 py-4 border-b">
          <div className="w-20 h-20 bg-gray-200 rounded flex items-center justify-center">
            <span className="text-xs text-gray-500">CO-OP BANK</span>
          </div>
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
            <span className="text-xs text-gray-500">GOVT SEAL</span>
          </div>
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
            <span className="text-xs text-gray-500">KE FLAG</span>
          </div>
        </div>

        <div className="px-8 py-4 text-right text-sm text-gray-600">
          PAGE 1 OF 1
        </div>

        {/* Transaction Details */}
        <div className="px-8 py-6">
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div className="space-y-2">
              <div className="flex">
                <span className="w-40 text-gray-600">Date:</span>
                <span className="font-semibold text-coop-green">Mon, 16 March 2024</span>
              </div>
              <div className="flex">
                <span className="w-40 text-gray-600">Reference Number:</span>
                <span className="font-semibold text-coop-green">AAAB3D27ED21</span>
              </div>
              <div className="flex">
                <span className="w-40 text-gray-600">Wallet:</span>
                <span className="font-semibold text-coop-green">Muranga Kilimo</span>
              </div>
              <div className="flex">
                <span className="w-40 text-gray-600">Farmer Name/ID:</span>
                <span className="font-semibold text-coop-green">Gidraf - 30123456</span>
              </div>
              <div className="flex">
                <span className="w-40 text-gray-600">Farmer Phone No:</span>
                <span className="font-semibold text-coop-green">0712345678</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex">
                <span className="w-40 text-gray-600">Agro-dealer Name:</span>
                <span className="font-semibold">Harrison Kungs</span>
              </div>
              <div className="flex">
                <span className="w-40 text-gray-600">Merchant ID:</span>
                <span className="font-semibold">POS1323535</span>
              </div>
              <div className="flex">
                <span className="w-40 text-gray-600">Phone Number:</span>
                <span className="font-semibold">0712 345 678</span>
              </div>
            </div>
          </div>

          {/* Products Table */}
          <div className="mb-8">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-coop-green text-white">
                  <th className="border border-white px-4 py-3 text-left">Product Code</th>
                  <th className="border border-white px-4 py-3 text-center">Quantity</th>
                  <th className="border border-white px-4 py-3 text-right">Price</th>
                  <th className="border border-white px-4 py-3 text-right">Total Amount</th>
                  <th className="border border-white px-4 py-3 text-right">Deduction</th>
                </tr>
              </thead>
              <tbody>
                {selectedProducts.map((product, index) => (
                  <tr key={product.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="border px-4 py-3">{product.name}</td>
                    <td className="border px-4 py-3 text-center">{product.quantity}</td>
                    <td className="border px-4 py-3 text-right">{product.price.toFixed(2)}</td>
                    <td className="border px-4 py-3 text-right">{product.total.toFixed(2)}</td>
                    <td className="border px-4 py-3 text-right">{product.deduction.toFixed(2)}</td>
                  </tr>
                ))}
                <tr className="bg-coop-green text-white font-bold">
                  <td className="border border-white px-4 py-3" colSpan={3}>TOTAL</td>
                  <td className="border border-white px-4 py-3 text-right">1,400.00</td>
                  <td className="border border-white px-4 py-3"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Buttons - Print View */}
        <div className="px-8 py-6 border-t flex justify-end gap-4 print:hidden">
          <button
            onClick={() => navigate('/transactions')}
            className="px-6 py-2 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50"
          >
            Back
          </button>
          <button
            onClick={() => window.print()}
            className="px-6 py-2 bg-coop-green text-white rounded-lg font-semibold hover:bg-green-700"
          >
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionReceipt;
