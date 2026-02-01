import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { studentInfo, subjects, calculateSGPA } from '../mockData';
import { Button } from './ui/button';
import { Card } from './ui/card';

const ResultPage = () => {
  const navigate = useNavigate();
  const creditSubjects = subjects.filter(sub => sub.credits > 0 && !sub.auditCourse);
  const sgpa = calculateSGPA();

  const getGradeColor = (grade) => {
    switch(grade) {
      case 'O': return 'text-green-600 bg-green-50';
      case 'A+': return 'text-blue-600 bg-blue-50';
      case 'A': return 'text-cyan-600 bg-cyan-50';
      case 'B+': return 'text-orange-600 bg-orange-50';
      case 'B': return 'text-yellow-600 bg-yellow-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-[#3f4d7d] text-white py-4 px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/dashboard')} className="hover:bg-white/10 p-2 rounded">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold">My Result - Semester I</h1>
          </div>
          <div className="text-sm">
            <div>{studentInfo.name}</div>
            <div className="text-xs opacity-90">{studentInfo.rollNo}</div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* SGPA Card */}
        <Card className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Semester Grade Point Average</h2>
              <p className="text-gray-600">Academic Year 2025-26 | Semester I</p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-[#3f4d7d]">{sgpa}</div>
              <div className="text-sm text-gray-600 mt-2">SGPA</div>
            </div>
          </div>
        </Card>

        {/* Results Table */}
        <Card className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-[#3f4d7d] text-white px-6 py-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Detailed Subject-wise Results</h3>
            <div className="flex gap-2">
              <Button className="bg-white text-[#3f4d7d] hover:bg-gray-100 flex items-center gap-2">
                <Printer size={16} />
                Print
              </Button>
              <Button className="bg-white text-[#3f4d7d] hover:bg-gray-100 flex items-center gap-2">
                <Download size={16} />
                Download
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Sr. No.</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Subject Code</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Subject Name</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Credits</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Insem (40)</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Endsem (60)</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Total (100)</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Grade</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Grade Point</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {creditSubjects.map((subject, index) => (
                  <tr key={subject.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-700">{index + 1}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{subject.code}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{subject.name}</td>
                    <td className="px-6 py-4 text-sm text-center text-gray-700">{subject.credits}</td>
                    <td className="px-6 py-4 text-sm text-center">
                      <span className="font-semibold text-gray-900">{subject.insemMarks}</span>
                      <span className="text-gray-500">/{subject.insemTotal}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-center">
                      <span className="font-semibold text-gray-900">{subject.endsemMarks}</span>
                      <span className="text-gray-500">/{subject.endsemTotal}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-center">
                      <span className="font-bold text-gray-900">{subject.totalMarks}</span>
                      <span className="text-gray-500">/{subject.totalMaxMarks}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${getGradeColor(subject.grade)}`}>
                        {subject.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-center font-bold text-[#3f4d7d]">{subject.gradePoint}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-50 border-t-2 border-gray-300">
                <tr>
                  <td colSpan="3" className="px-6 py-4 text-sm font-bold text-gray-900">Total</td>
                  <td className="px-6 py-4 text-sm text-center font-bold text-gray-900">
                    {creditSubjects.reduce((sum, sub) => sum + sub.credits, 0)}
                  </td>
                  <td colSpan="4"></td>
                  <td className="px-6 py-4 text-sm text-center font-bold text-[#3f4d7d] text-lg">
                    SGPA: {sgpa}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Card>

        {/* Grade Legend */}
        <Card className="bg-white rounded-lg shadow-lg p-6 mt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Grading System</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold text-green-600 bg-green-50">O</span>
              <span className="text-sm text-gray-600">Outstanding (10) - 90%+</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold text-blue-600 bg-blue-50">A+</span>
              <span className="text-sm text-gray-600">Excellent (9) - 80-89%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold text-cyan-600 bg-cyan-50">A</span>
              <span className="text-sm text-gray-600">Very Good (8) - 70-79%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold text-orange-600 bg-orange-50">B+</span>
              <span className="text-sm text-gray-600">Good (7) - 60-69%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold text-yellow-600 bg-yellow-50">B</span>
              <span className="text-sm text-gray-600">Above Average (6) - 50-59%</span>
            </div>
          </div>
        </Card>

        {/* Performance Summary */}
        <Card className="bg-white rounded-lg shadow-lg p-6 mt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Performance Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600">
                {creditSubjects.find(s => s.grade === 'O')?.name || 'Electronics'}
              </div>
              <div className="text-sm text-gray-600 mt-2">Highest Performance</div>
              <div className="text-lg font-semibold text-green-600 mt-1">Grade: O (10 points)</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-xl font-bold text-orange-600">
                {creditSubjects.filter(s => s.grade === 'B+').map(s => s.name.split(' ')[0]).join(', ')}
              </div>
              <div className="text-sm text-gray-600 mt-2">Needs Improvement</div>
              <div className="text-lg font-semibold text-orange-600 mt-1">Grade: B+ (7 points)</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">{sgpa}</div>
              <div className="text-sm text-gray-600 mt-2">Overall SGPA</div>
              <div className="text-lg font-semibold text-blue-600 mt-1">Excellent Performance</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ResultPage;
