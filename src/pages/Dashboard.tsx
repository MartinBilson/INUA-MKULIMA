import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product, SelectedProduct } from '../types';

const PRODUCTS: Product[] = [
  { id: '1', name: 'Animal feeds 10kg', price: 1500 },
  { id: '2', name: 'Mineral salts 500g', price: 300 },
  { id: '3', name: 'Maize seeds 2kg', price: 360 },
  { id: '4', name: 'Mango seedling 1pc', price: 150 },
  { id: '5', name: 'Mango fruit fly trap 1pc', price: 1500 },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem('user') || '{}');
  const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>([]);

  const addProduct = (product: Product) => {
    const existing = selectedProducts.find(p => p.id === product.id);
    
    if (existing) {
      setSelectedProducts(selectedProducts.map(p => 
        p.id === product.id 
          ? { 
              ...p, 
              quantity: p.quantity + 1,
              total: (p.quantity + 1) * p.price,
              deduction: calculateDeduction((p.quantity + 1) * p.price)
            }
          : p
      ));
    } else {
      setSelectedProducts([...selectedProducts, {
        ...product,
        quantity: 1,
        total: product.price,
        deduction: calculateDeduction(product.price)
      }]);
    }
  };

  const removeProduct = (productId: string) => {
    setSelectedProducts(selectedProducts.filter(p => p.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      removeProduct(productId);
      return;
    }
    
    setSelectedProducts(selectedProducts.map(p => 
      p.id === productId 
        ? { 
            ...p, 
            quantity,
            total: quantity * p.price,
            deduction: calculateDeduction(quantity * p.price)
          }
        : p
    ));
  };

  const calculateDeduction = (total: number) => {
    // 60% subsidy
    return Math.round(total * 0.6);
  };

  const getTotalAmount = () => {
    return selectedProducts.reduce((sum, p) => sum + p.total, 0);
  };

  const getTotalDeduction = () => {
    return selectedProducts.reduce((sum, p) => sum + p.deduction, 0);
  };

  const handleProceed = () => {
    if (selectedProducts.length === 0) return;
    
    sessionStorage.setItem('selectedProducts', JSON.stringify(selectedProducts));
    navigate('/summary');
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm">
          <button className="flex items-center gap-1 px-4 py-2 bg-coop-yellow text-white rounded-lg hover:bg-yellow-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <span className="text-coop-yellow font-semibold">Product Details</span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6">Product Details</h2>

        {/* Wallet Balance */}
        <div className="mb-8 p-4 bg-gray-50 rounded-lg">
          <p className="text-lg">
            <span className="font-semibold">Inua mkulima wallet</span> balance: 
            <span className="font-bold text-coop-green ml-2">Kes {user.walletBalance?.toLocaleString() || '2,400.00'}</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Products List */}
          <div>
            <h3 className="text-lg font-bold mb-4">Products</h3>
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Product name</th>
                    <th className="px-4 py-3 text-right font-semibold">Price</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS.map((product, index) => {
                    const isSelected = selectedProducts.some(p => p.id === product.id);
                    return (
                      <tr key={product.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-4 py-3 text-gray-700">{product.name}</td>
                        <td className="px-4 py-3 text-right text-gray-700">{product.price.toLocaleString()} kes</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => addProduct(product)}
                            disabled={isSelected}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                              isSelected 
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                                : 'bg-coop-green text-white hover:bg-green-700'
                            }`}
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Selected Products */}
          <div>
            <h3 className="text-lg font-bold mb-4">Selected Products</h3>
            {selectedProducts.length === 0 ? (
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                <p className="text-gray-400 italic">
                  Please select a products from<br />
                  the products panel first
                </p>
              </div>
            ) : (
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Product name</th>
                      <th className="px-4 py-3 text-center font-semibold">Qty</th>
                      <th className="px-4 py-3 text-right font-semibold">Price</th>
                      <th className="px-4 py-3 text-right font-semibold">Total</th>
                      <th className="px-4 py-3 text-right font-semibold">Deduction</th>
                      <th className="px-4 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedProducts.map((product, index) => (
                      <tr key={product.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-4 py-3 text-sm text-gray-700">{product.name.split(' ')[0]} {product.name.split(' ')[1]}</td>
                        <td className="px-4 py-3 text-center">
                          <input
                            type="number"
                            value={product.quantity}
                            onChange={(e) => updateQuantity(product.id, parseInt(e.target.value) || 0)}
                            className="w-16 px-2 py-1 border rounded text-center"
                            min="1"
                          />
                        </td>
                        <td className="px-4 py-3 text-right text-sm text-gray-700">{product.price} kes</td>
                        <td className="px-4 py-3 text-right text-sm text-gray-700">{product.total} kes</td>
                        <td className="px-4 py-3 text-right">
                          <input
                            type="text"
                            value={product.deduction}
                            readOnly
                            className="w-20 px-2 py-1 border rounded text-right bg-gray-50"
                          />
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => removeProduct(product.id)}
                            className="w-8 h-8 rounded-full bg-red-100 text-red-600 hover:bg-red-200 flex items-center justify-center transition-colors"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-bold">
                      <td className="px-4 py-3">Total</td>
                      <td className="px-4 py-3"></td>
                      <td className="px-4 py-3"></td>
                      <td className="px-4 py-3"></td>
                      <td className="px-4 py-3 text-right">{getTotalDeduction().toLocaleString()} kes</td>
                      <td className="px-4 py-3"></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        {selectedProducts.length > 0 && (
          <div className="mt-8 flex justify-end gap-4">
            <button
              onClick={() => setSelectedProducts([])}
              className="px-8 py-3 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleProceed}
              className="px-8 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
            >
              Deduct {getTotalDeduction().toLocaleString()}.00 Kes
            </button>
          </div>
        )}

        {/* Subsidy Notice */}
        {selectedProducts.length > 0 && (
          <div className="mt-6 text-center">
            <p className="text-red-600 text-sm italic">
              You will receive {getTotalDeduction().toLocaleString()}.00 kes from the subsidy program. If this does not cover the total cost of the purchase ensure you get the balance from the customer.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
