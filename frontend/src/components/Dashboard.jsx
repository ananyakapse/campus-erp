import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, ChevronRight, Bell, RefreshCw, ChevronLeft } from 'lucide-react';
import { studentInfo, subjects, calculateSGPA, timetable, syllabusStatus } from '../mockData';
import { Button } from './ui/button';
import { Card } from './ui/card';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [currentDay, setCurrentDay] = useState(4); // Friday
  const [syllabusPage, setSyllabusPage] = useState(0);
  const itemsPerPage = 13;

  const tabs = ['Dashboard', 'News', 'Videos', 'Gallery', 'Events'];
  
  const sidebarItems = [
    { name: 'Student Module', hasSubmenu: false },
    { name: 'Attendance', hasSubmenu: true },
    { name: 'Fees', hasSubmenu: true },
    { name: 'Profile', hasSubmenu: false },
    { name: 'E-Learning', hasSubmenu: true },
    { name: 'Change of Information', hasSubmenu: true },
    { name: 'D-Wallet', hasSubmenu: true },
    { name: 'Examination', hasSubmenu: true },
    { name: 'Placement', hasSubmenu: false }
  ];

  const handleLogout = () => {
    navigate('/');
  };

  // Pre-calculate values to avoid complex nested expressions
  const creditSubjects = subjects.filter(sub => sub.credits > 0 && !sub.auditCourse);
  const subjectsWithAttendance = subjects.filter(s => s.attendance);
  const totalAttendance = subjectsWithAttendance.reduce((sum, sub) => sum + sub.attendance, 0);
  const avgAttendance = (totalAttendance / subjectsWithAttendance.length).toFixed(2);

  const currentTimetable = timetable[currentDay];
  const startIdx = syllabusPage * itemsPerPage;
  const endIdx = (syllabusPage + 1) * itemsPerPage;
  const displayedSyllabusStatus = syllabusStatus.slice(startIdx, endIdx);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-[#3f4d7d] text-white">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <Menu className="cursor-pointer" size={24} />
            <div className="flex items-center gap-3">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/3595/3595455.png" 
                alt="AISSMS Logo" 
                className="h-10 w-10 bg-white p-1 rounded-full"
              />
              <div>
                <div className="text-sm font-semibold">AISSMS Institute of Information Technology, Haveli</div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="text-sm font-medium hover:underline cursor-pointer flex items-center gap-1"
              >
                {studentInfo.name}
                <ChevronRight size={16} className={`transition-transform ${showProfileMenu ? 'rotate-90' : ''}`} />
              </button>
              {showProfileMenu && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-white text-gray-800 rounded-lg shadow-xl z-50 border border-gray-200">
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-4 pb-4 border-b">
                      <img 
                        src={studentInfo.profileImage} 
                        alt="Profile" 
                        className="h-16 w-16 rounded-full border-2 border-[#3f4d7d]"
                      />
                      <div>
                        <div className="font-bold text-lg">{studentInfo.name}</div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-orange-600">
                        <span className="font-semibold">📱</span>
                        <span>{studentInfo.rollNo}</span>
                      </div>
                      <div className="flex items-center gap-2 text-orange-600">
                        <span className="font-semibold">👤</span>
                        <span>{studentInfo.studentType}</span>
                      </div>
                      <div className="flex items-center gap-2 text-orange-600">
                        <span className="font-semibold">🎓</span>
                        <span>{studentInfo.year}</span>
                      </div>
                      <div className="flex items-center gap-2 text-orange-600">
                        <span className="font-semibold">📚</span>
                        <span>{studentInfo.semester}</span>
                      </div>
                      <div className="flex items-center gap-2 text-orange-600">
                        <span className="font-semibold">🏛️</span>
                        <span className="text-xs">{studentInfo.institute}</span>
                      </div>
                      <div className="flex items-center gap-2 text-orange-600">
                        <span className="font-semibold">📧</span>
                        <span className="text-xs">{studentInfo.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-orange-600">
                        <span className="font-semibold">📞</span>
                        <span>{studentInfo.phone || 'Not provided'}</span>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t space-y-2">
                      <button className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded flex items-center gap-2 text-gray-700">
                        <span>🔄</span>
                        <span>Change Password</span>
                      </button>
                      <button 
                        onClick={handleLogout}
                        className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded flex items-center gap-2 text-orange-600 font-medium"
                      >
                        <span>🚪</span>
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="text-right text-xs">
              <div>31-JAN</div>
              <div>11:25</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg min-h-[calc(100vh-60px)]">
          <div className="p-4">
            {sidebarItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between px-4 py-3 mb-1 hover:bg-gray-100 cursor-pointer rounded-lg transition-colors group"
              >
                <span className="text-gray-700 text-sm group-hover:text-[#3f4d7d]">{item.name}</span>
                {item.hasSubmenu && <ChevronRight size={16} className="text-gray-400 group-hover:text-[#3f4d7d]" />}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-t-lg font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-white text-[#3f4d7d] shadow-md'
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Dashboard Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* My Timetable */}
            <Card className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-700">My Timetable</h3>
              </div>
              <div className="flex items-center justify-between mb-4">
                <button 
                  onClick={() => setCurrentDay(Math.max(0, currentDay - 1))}
                  disabled={currentDay === 0}
                  className="p-1 hover:bg-gray-100 rounded disabled:opacity-30"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="text-center">
                  <div className="font-semibold text-gray-800">{currentTimetable.day}</div>
                  <div className="text-xs text-gray-500">{currentTimetable.date}</div>
                </div>
                <button 
                  onClick={() => setCurrentDay(Math.min(4, currentDay + 1))}
                  disabled={currentDay === 4}
                  className="p-1 hover:bg-gray-100 rounded disabled:opacity-30"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
              <div className="space-y-3">
                {currentTimetable.classes.map((cls, idx) => (
                  <div key={idx} className="border-l-4 border-[#3f4d7d] pl-3 py-2">
                    <div className="text-xs text-gray-500">{cls.time}</div>
                    <div className="text-sm font-medium text-gray-800 mt-1">{cls.subject}</div>
                    <div className="text-xs text-gray-500 mt-1">{cls.room}</div>
                  </div>
                ))}
              </div>
            </Card>

            {/* My Syllabus Status */}
            <Card className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-700">My Syllabus Status</h3>
                <RefreshCw size={18} className="text-gray-400 cursor-pointer hover:text-[#3f4d7d]" />
              </div>
              <div className="text-xs text-gray-500 text-right mb-3">31/01/2026 01:03 AM</div>
              <div className="h-48">
                <div className="flex items-end justify-between h-full gap-1">
                  {displayedSyllabusStatus.map((item, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center justify-end">
                      <div 
                        className="w-full bg-[#3f4d7d] rounded-t transition-all hover:bg-[#2e3a5f]"
                        style={{ height: `${item.percentage}%` }}
                      >
                        {item.percentage === 100 && (
                          <div className="text-[8px] text-white text-center pt-1">{item.label}</div>
                        )}
                      </div>
                      <div className="text-[7px] text-gray-600 mt-1 transform -rotate-45 origin-top-left w-16">
                        {item.code}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {syllabusStatus.length > itemsPerPage && (
                <div className="flex items-center justify-center gap-2 mt-4">
                  <button 
                    onClick={() => setSyllabusPage(0)}
                    disabled={syllabusPage === 0}
                    className="text-xs text-gray-600 hover:text-[#3f4d7d] disabled:opacity-30"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button 
                    onClick={() => setSyllabusPage(1)}
                    disabled={syllabusPage === 1}
                    className="text-xs text-gray-600 hover:text-[#3f4d7d] disabled:opacity-30"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </Card>

            {/* My Attendance */}
            <Card 
              onClick={() => navigate('/attendance')}
              className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-700 group-hover:text-[#3f4d7d]">My Attendance ({avgAttendance}%)</h3>
                <RefreshCw size={18} className="text-gray-400 cursor-pointer group-hover:text-[#3f4d7d]" />
              </div>
              <div className="text-xs text-gray-500 mb-3">31/01/2026 01:01 AM</div>
              <div className="space-y-2 max-h-52 overflow-y-auto">
                {subjects.filter(s => s.attendance).map((subject, idx) => (
                  <div key={idx} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div className="flex-1">
                      <div className="text-xs font-medium text-gray-700">{subject.code}</div>
                      <div className="text-xs text-gray-500">{subject.name}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">{subject.attendance.toFixed(2)}%</span>
                      {subject.eligible && <span className="text-green-600 text-lg">✓</span>}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                  <span>Eligible</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
                  <span>Not-Eligible</span>
                </div>
              </div>
            </Card>

            {/* My Exam */}
            <Card 
              onClick={() => navigate('/exam')}
              className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-all cursor-pointer group"
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-4 group-hover:text-[#3f4d7d]">My Exam</h3>
              <div className="flex items-center justify-center h-40">
                <div className="text-center text-gray-400">
                  <div className="text-4xl mb-2">📝</div>
                  <div className="text-sm">Click to view exam schedule</div>
                </div>
              </div>
            </Card>

            {/* My Fees Status */}
            <Card 
              onClick={() => navigate('/fees')}
              className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-700 group-hover:text-[#3f4d7d]">My Fees Status</h3>
                <RefreshCw size={18} className="text-gray-400 cursor-pointer group-hover:text-[#3f4d7d]" />
              </div>
              <div className="text-xs text-gray-500 text-right mb-4">31/01/2026 11:21 AM</div>
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-2">Regular Fee</div>
                  <div className="text-sm font-medium text-gray-700 mb-2">Inst-I</div>
                  <div className="flex items-center gap-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                  <div className="text-xs text-green-600 font-semibold mt-1">Paid</div>
                </div>
              </div>
            </Card>

            {/* My Result */}
            <Card 
              onClick={() => navigate('/result')}
              className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-all cursor-pointer group"
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-4 group-hover:text-[#3f4d7d]">My Result</h3>
              <div className="flex items-center justify-center h-40">
                <div className="text-center">
                  <div className="text-6xl font-bold text-[#3f4d7d] mb-2">{calculateSGPA()}</div>
                  <div className="text-sm text-gray-600">SGPA</div>
                  <div className="text-xs text-gray-500 mt-2">Click to view detailed results</div>
                </div>
              </div>
            </Card>

            {/* Back Subject Details */}
            <Card 
              onClick={() => navigate('/back-subjects')}
              className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-all cursor-pointer group"
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-4 group-hover:text-[#3f4d7d]">Back Subject Details</h3>
              <div className="flex items-center justify-center h-40">
                <div className="text-center text-green-500">
                  <div className="text-6xl mb-2">👍</div>
                  <div className="text-sm font-semibold">No Back Subjects</div>
                  <div className="text-xs text-gray-500 mt-2">Great job!</div>
                </div>
              </div>
            </Card>

            {/* Important Updates */}
            <Card className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Important Updates</h3>
              <div className="flex items-center justify-center h-40">
                <div className="text-center text-gray-400">
                  <div className="text-4xl mb-2">🔔</div>
                  <div className="text-sm">No new updates</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Notification Bell */}
      <div className="fixed bottom-6 right-6">
        <button className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 relative">
          <Bell size={24} />
          <span className="absolute -top-1 -right-1 bg-white text-red-500 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">0</span>
        </button>
      </div>

      {/* Footer */}
      <div className="bg-[#2d2d2d] text-white py-3 px-6 text-center">
        <div className="flex items-center justify-center gap-2 text-xs">
          <span>Copyright © 2021</span>
          <img 
            src="https://cdn-icons-png.flaticon.com/512/2920/2920277.png" 
            alt="Wordpro Logo" 
            className="h-4 w-4"
          />
          <span>Wordpro Computer Consultancy Services Pvt. Ltd.</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
