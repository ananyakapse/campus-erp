import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Download, CreditCard } from 'lucide-react';
import { studentInfo, feesData } from '../mockData';
import { Card } from './ui/card';
import { Button } from './ui/button';

const FeesPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-[#3f4d7d] text-white py-4 px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/dashboard')} className="hover:bg-white/10 p-2 rounded">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold">My Fees Details</h1>
          </div>
          <div className="text-sm">
            <div>{studentInfo.name}</div>
            <div className="text-xs opacity-90">{studentInfo.rollNo}</div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Fee Summary */}
        <Card className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Fee Payment Summary</h2>
          <p className="text-gray-600 mb-6">Academic Year 2025-26 | Semester I</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="text-sm text-gray-600 mb-2">Total Fees</div>
              <div className="text-3xl font-bold text-[#3f4d7d]">₹ {(feesData.regularFee.amount + feesData.examFee.amount).toLocaleString()}</div>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <div className="text-sm text-gray-600 mb-2">Amount Paid</div>
              <div className="text-3xl font-bold text-green-600">₹ {(feesData.regularFee.paidAmount + feesData.examFee.paidAmount).toLocaleString()}</div>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <div className="text-sm text-gray-600 mb-2">Balance Due</div>
              <div className="text-3xl font-bold text-orange-600">₹ 0</div>
            </div>
          </div>
        </Card>

        {/* Regular Fee Details */}
        <Card className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-800">Regular Fee - Installment I</h3>
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle size={24} />
              <span className="font-semibold">Paid</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Fee Amount:</span>
                  <span className="font-semibold text-gray-800">₹ {feesData.regularFee.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount Paid:</span>
                  <span className="font-semibold text-green-600">₹ {feesData.regularFee.paidAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Due Date:</span>
                  <span className="font-semibold text-gray-800">{feesData.regularFee.dueDate}</span>
                </div>
              </div>
            </div>
            <div>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Date:</span>
                  <span className="font-semibold text-gray-800">{feesData.regularFee.paymentDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Transaction ID:</span>
                  <span className="font-semibold text-gray-800">{feesData.regularFee.transactionId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Mode:</span>
                  <span className="font-semibold text-gray-800">Online</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-green-500 h-3 rounded-full" style={{ width: '100%' }}></div>
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-600">
              <span>Progress</span>
              <span className="font-semibold text-green-600">100% Completed</span>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <Button className="flex items-center gap-2 bg-[#3f4d7d] hover:bg-[#2e3a5f] text-white">
              <Download size={16} />
              Download Receipt
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <CreditCard size={16} />
              View Details
            </Button>
          </div>
        </Card>

        {/* Exam Fee Details */}
        <Card className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-800">Examination Fee</h3>
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle size={24} />
              <span className="font-semibold">Paid</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Fee Amount:</span>
                  <span className="font-semibold text-gray-800">₹ {feesData.examFee.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount Paid:</span>
                  <span className="font-semibold text-green-600">₹ {feesData.examFee.paidAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Due Date:</span>
                  <span className="font-semibold text-gray-800">{feesData.examFee.dueDate}</span>
                </div>
              </div>
            </div>
            <div>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Date:</span>
                  <span className="font-semibold text-gray-800">{feesData.examFee.paymentDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Transaction ID:</span>
                  <span className="font-semibold text-gray-800">{feesData.examFee.transactionId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Mode:</span>
                  <span className="font-semibold text-gray-800">Online</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-green-500 h-3 rounded-full" style={{ width: '100%' }}></div>
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-600">
              <span>Progress</span>
              <span className="font-semibold text-green-600">100% Completed</span>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <Button className="flex items-center gap-2 bg-[#3f4d7d] hover:bg-[#2e3a5f] text-white">
              <Download size={16} />
              Download Receipt
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <CreditCard size={16} />
              View Details
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default FeesPage;
