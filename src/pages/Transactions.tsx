import { useNavigate } from 'react-router-dom';

interface Transaction {
  id: string;
  date: string;
  reference: string;
  farmer: string;
  amount: number;
  status: 'completed' | 'pending';
}

const Transactions = () => {
  const navigate = useNavigate();

  const transactions: Transaction[] = [
    {
      id: '1',
      date: '16 March 2024',
      reference: 'AAAB3D27ED21',
      farmer: 'Gidraf - 30123456',
      amount: 1400,
      status: 'completed'
    },
    {
      id: '2',
      date: '15 March 2024',
      reference: 'AAAB3D27ED20',
      farmer: 'Jane Mwangi - 30123457',
      amount: 2100,
      status: 'completed'
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Transactions</h1>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left font-semibold">Date</th>
              <th className="px-6 py-4 text-left font-semibold">Reference</th>
              <th className="px-6 py-4 text-left font-semibold">Farmer</th>
              <th className="px-6 py-4 text-right font-semibold">Amount (KES)</th>
              <th className="px-6 py-4 text-center font-semibold">Status</th>
              <th className="px-6 py-4 text-center font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction, index) => (
              <tr key={transaction.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4">{transaction.date}</td>
                <td className="px-6 py-4 font-mono text-sm">{transaction.reference}</td>
                <td className="px-6 py-4">{transaction.farmer}</td>
                <td className="px-6 py-4 text-right font-semibold">{transaction.amount.toLocaleString()}</td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    transaction.status === 'completed' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {transaction.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => navigate('/receipt')}
                    className="text-coop-green hover:text-green-700 font-semibold"
                  >
                    View Receipt
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;
