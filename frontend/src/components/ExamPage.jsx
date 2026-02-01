import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MapPin } from 'lucide-react';
import { studentInfo, exams } from '../mockData';
import { Card } from './ui/card';

const ExamPage = () => {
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
            <h1 className="text-xl font-bold">My Examination Schedule</h1>
          </div>
          <div className="text-sm">
            <div>{studentInfo.name}</div>
            <div className="text-xs opacity-90">{studentInfo.rollNo}</div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Upcoming Exams */}
        <Card className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">End Semester Examination - Schedule</h2>
          <p className="text-gray-600 mb-6">Academic Year 2025-26 | Semester I (First Year)</p>

          <div className="space-y-4">
            {exams.map((exam, index) => (
              <div 
                key={index} 
                className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-all hover:border-[#3f4d7d]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">{exam.subject}</h3>
                    <div className="flex items-center gap-6 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-[#3f4d7d]" />
                        <span>{exam.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={16} className="text-[#3f4d7d]" />
                        <span>{exam.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-[#3f4d7d]" />
                        <span>Room: {exam.type === 'AM' ? 'A-101' : 'B-205'}</span>
                      </div>
                    </div>
                  </div>
                  <div className="px-4 py-2 bg-[#3f4d7d] text-white rounded-lg font-semibold">
                    {exam.type}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Exam Instructions */}
        <Card className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Important Exam Instructions</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-[#3f4d7d] font-bold">•</span>
              <span>Students must report to the examination hall 15 minutes before the scheduled time.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#3f4d7d] font-bold">•</span>
              <span>Carry your college ID card and examination hall ticket mandatory.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#3f4d7d] font-bold">•</span>
              <span>Electronic devices (mobile phones, calculators, smartwatches) are strictly prohibited.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#3f4d7d] font-bold">•</span>
              <span>Students arriving late by more than 30 minutes will not be allowed to enter.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#3f4d7d] font-bold">•</span>
              <span>Use of unfair means will result in cancellation of examination.</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default ExamPage;
