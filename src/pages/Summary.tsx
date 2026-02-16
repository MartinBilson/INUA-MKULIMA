import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SelectedProduct } from '../types';

const Summary = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>([]);

  useEffect(() => {
    const products = JSON.parse(sessionStorage.getItem('selectedProducts') || '[]');
    if (products.length === 0) {
      navigate('/dashboard');
      return;
    }
    setSelectedProducts(products);
  }, [navigate]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(t => t - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const getTotalAmount = () => {
    return selectedProducts.reduce((sum, p) => sum + p.total, 0);
  };

  const getTotalDeduction = () => {
    return selectedProducts.reduce((sum, p) => sum + p.deduction, 0);
  };

  const handlePayment = () => {
    const otpValue = otp.join('');
    if (otpValue.length === 6) {
      navigate('/success');
    }
  };

  const handleResend = () => {
    setTimer(30);
    setOtp(['', '', '', '', '', '']);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm">
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-1 px-4 py-2 bg-coop-yellow text-white rounded-lg hover:bg-yellow-600"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <span className="text-gray-400">Product Details</span>
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-coop-yellow font-semibold">Summary</span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-8">Summary</h2>

        {/* Selected Products Table */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Selected Products</h3>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold">Product name</th>
                  <th className="px-6 py-3 text-center font-semibold">Quantity</th>
                  <th className="px-6 py-3 text-right font-semibold">Price</th>
                  <th className="px-6 py-3 text-right font-semibold">Total</th>
                  <th className="px-6 py-3 text-right font-semibold">Deduction</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {selectedProducts.map((product, index) => (
                  <tr key={product.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4">{product.name}</td>
                    <td className="px-6 py-4 text-center">{product.quantity}</td>
                    <td className="px-6 py-4 text-right">{product.price.toLocaleString()} kes</td>
                    <td className="px-6 py-4 text-right">{product.total.toLocaleString()} kes</td>
                    <td className="px-6 py-4 text-right font-semibold">{product.deduction.toLocaleString()} kes</td>
                    <td className="px-6 py-4 text-right">
                      <button className="w-8 h-8 rounded-full bg-red-100 text-red-600 hover:bg-red-200 flex items-center justify-center transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
                <tr className="bg-coop-green text-white font-bold">
                  <td className="px-6 py-4" colSpan={4}>TOTAL</td>
                  <td className="px-6 py-4 text-right text-lg">{getTotalDeduction().toLocaleString()} kes</td>
                  <td className="px-6 py-4"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* OTP Section */}
        <div className="mb-8">
          <p className="text-center mb-6">
            Enter the <span className="font-semibold">verification code</span> sent to the parent at{' '}
            <span className="font-semibold">072******715</span> via SMS.
          </p>

          <div className="flex justify-center gap-3 mb-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-14 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:border-coop-yellow focus:outline-none"
              />
            ))}
          </div>

          <p className="text-center text-sm text-gray-600">
            Didn't receive OTP?{' '}
            {timer > 0 ? (
              <span>
                Resend in <span className="text-coop-yellow font-semibold">{timer}sec</span>
              </span>
            ) : (
              <button onClick={handleResend} className="text-coop-yellow font-semibold hover:underline">
                Resend now
              </button>
            )}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex-1 px-8 py-3 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            Back
          </button>
          <button
            onClick={handlePayment}
            disabled={otp.join('').length !== 6}
            className="flex-1 px-8 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Pay {getTotalDeduction().toLocaleString()} Kes
          </button>
        </div>

        {/* Subsidy Notice */}
        <div className="text-center">
          <p className="text-red-600 text-sm italic">
            You will receive {getTotalDeduction().toLocaleString()}.00 kes from the subsidy program. If this does not cover the total cost of the purchase ensure you get the balance from the customer.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Summary;
