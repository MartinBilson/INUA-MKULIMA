import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SelectedProduct } from '../types';

const Success = () => {
  const navigate = useNavigate();
  const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>([]);
  const [refNumber] = useState('Abakfah3913af');
  const [date] = useState('16 March 2024');
  const [farmerName] = useState('Gladys Kivuva -12345678');

  useEffect(() => {
    const products = JSON.parse(sessionStorage.getItem('selectedProducts') || '[]');
    if (products.length === 0) {
      navigate('/dashboard');
      return;
    }
    setSelectedProducts(products);
  }, [navigate]);

  const getTotalAmount = () => {
    return selectedProducts.reduce((sum, p) => sum + p.deduction, 0);
  };

  const handleDone = () => {
    sessionStorage.removeItem('selectedProducts');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-12 max-w-lg w-full">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Payment Successful</h1>
          
          <div className="my-6">
            <p className="text-sm mb-1">
              Ref Number: <span className="font-bold">{refNumber}</span>
            </p>
            <p className="text-sm">
              Date: <span className="font-bold">{date}</span>
            </p>
          </div>

          {/* Success Icon */}
          <div className="my-8 flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-gray-800 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              {/* Animated lines */}
              <div className="absolute -top-2 -right-2 w-8 h-1 bg-gray-800 rounded transform rotate-45"></div>
              <div className="absolute -top-4 right-4 w-6 h-1 bg-gray-800 rounded transform rotate-45"></div>
              <div className="absolute -bottom-2 -right-2 w-8 h-1 bg-gray-800 rounded transform -rotate-45"></div>
            </div>
          </div>

          {/* Amount */}
          <div className="my-8">
            <p className="text-4xl font-bold">{getTotalAmount().toLocaleString()}.00 KES</p>
          </div>

          {/* Details */}
          <div className="mb-8">
            <p className="text-gray-700">Agrovet product purchase for</p>
            <p className="font-bold text-lg">{farmerName}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => window.print()}
              className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Download Receipt
            </button>
            <button
              onClick={handleDone}
              className="flex-1 px-6 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;
