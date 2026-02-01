import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { studentInfo, backSubjects } from '../mockData';
import { Card } from './ui/card';

const BackSubjectsPage = () => {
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
            <h1 className="text-xl font-bold">Back Subject Details</h1>
          </div>
          <div className="text-sm">
            <div>{studentInfo.name}</div>
            <div className="text-xs opacity-90">{studentInfo.rollNo}</div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <Card className="bg-white rounded-lg shadow-lg p-12">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="mb-6">
              <CheckCircle2 size={120} className="text-green-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Excellent Performance!</h2>
            <p className="text-xl text-gray-600 mb-6">You have no back subjects.</p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 max-w-2xl">
              <p className="text-gray-700">
                Congratulations! You have successfully cleared all subjects in the current semester. 
                Keep up the great work and continue maintaining this excellent academic performance.
              </p>
            </div>
            <div className="mt-8">
              <button 
                onClick={() => navigate('/dashboard')}
                className="px-6 py-3 bg-[#3f4d7d] hover:bg-[#2e3a5f] text-white rounded-lg font-semibold transition-all"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </Card>

        {/* Academic Tips */}
        <Card className="bg-white rounded-lg shadow-lg p-6 mt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Keep Up the Good Work!</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl mb-2">📚</div>
              <h4 className="font-semibold text-gray-800 mb-2">Consistent Study</h4>
              <p className="text-sm text-gray-600">Maintain regular study habits to stay ahead in all subjects.</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">✅</div>
              <h4 className="font-semibold text-gray-800 mb-2">Attend Classes</h4>
              <p className="text-sm text-gray-600">Keep your attendance above 75% for all subjects.</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl mb-2">🎯</div>
              <h4 className="font-semibold text-gray-800 mb-2">Set Goals</h4>
              <p className="text-sm text-gray-600">Aim for higher grades and continuous improvement.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default BackSubjectsPage;
