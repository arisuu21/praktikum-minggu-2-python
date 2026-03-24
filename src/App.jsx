import React, { useState, useEffect } from 'react';
import { Camera, CheckCircle, XCircle, User, Clock, Calendar, LogOut, History, Home, AlertCircle, ArrowLeft } from 'lucide-react';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSchedule, setSelectedSchedule] = useState('');
  const [scannedStudents, setScannedStudents] = useState([]);
  const [showResult, setShowResult] = useState(null);
  const [notification, setNotification] = useState(null);

  // Mock data
  const mockClasses = ['Grade 10A', 'Grade 10B', 'Grade 11A', 'Grade 11B'];
  const mockSchedules = ['Mathematics - 08:00', 'Science - 09:30', 'English - 11:00', 'History - 13:00'];
  
  const mockStudents = {
    'STUDENT001': { name: 'Ahmad Rizki', class: 'Grade 10A' },
    'STUDENT002': { name: 'Siti Nurhaliza', class: 'Grade 10A' },
    'STUDENT003': { name: 'Budi Santoso', class: 'Grade 10B' },
    'STUDENT004': { name: 'Dewi Lestari', class: 'Grade 11A' },
    'STUDENT005': { name: 'Eko Prasetyo', class: 'Grade 11B' }
  };

  // Simulate splash screen delay
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('login');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen('dashboard');
  };

  const handleScan = (qrData) => {
    const studentId = qrData;
    const currentTime = new Date().toLocaleTimeString();
    
    // Check if student exists
    if (mockStudents[studentId]) {
      const student = mockStudents[studentId];
      
      // Check if already scanned in this session
      const alreadyScanned = scannedStudents.some(s => s.id === studentId);
      
      if (alreadyScanned) {
        setShowResult({
          type: 'error',
          message: 'Student already marked present!',
          student: student,
          time: currentTime
        });
      } else {
        // Add to scanned students
        const newScan = {
          id: studentId,
          ...student,
          time: currentTime,
          status: 'Present'
        };
        setScannedStudents(prev => [...prev, newScan]);
        
        // Generate parent notification
        setNotification({
          studentName: student.name,
          className: selectedClass,
          time: currentTime,
          message: `Your child ${student.name} has been marked present in ${selectedClass} at ${currentTime}.`
        });
        
        setShowResult({
          type: 'success',
          message: 'Attendance recorded successfully!',
          student: student,
          time: currentTime
        });
      }
    } else {
      setShowResult({
        type: 'error',
        message: 'Invalid QR Code! Student not found.',
        student: null,
        time: currentTime
      });
    }
  };

  const simulateScan = (studentId) => {
    handleScan(studentId);
  };

  // Screen Components
  const SplashScreen = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-6">
      <div className="bg-green-600 w-24 h-24 rounded-full flex items-center justify-center mb-8 shadow-lg">
        <Camera className="text-white w-12 h-12" />
      </div>
      <h1 className="text-4xl font-extrabold text-green-800 mb-2 tracking-tight">SIPANDAI</h1>
      <p className="text-green-600 text-xl font-medium text-center">Smart Presence, Trusted by Parents</p>
    </div>
  );

  const LoginScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-6">
      <div className="max-w-md mx-auto mt-16">
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-green-100">
          <div className="text-center mb-8">
            <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
              <User className="text-white w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-green-800 mb-2">Teacher Login</h2>
            <p className="text-gray-600">Access your attendance dashboard</p>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username or Email</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                placeholder="teacher@school.edu"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input 
                type="password" 
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                placeholder="••••••••"
              />
            </div>
            
            <button 
              onClick={handleLogin}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const DashboardScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-6">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6 border border-green-100">
          <h2 className="text-xl font-bold text-green-800 mb-2">Good morning, Teacher!</h2>
          <p className="text-gray-600">Ready to take attendance today?</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => setCurrentScreen('classSelection')}
            className="bg-green-600 hover:bg-green-700 text-white p-6 rounded-2xl flex flex-col items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-1"
          >
            <Camera className="w-8 h-8 mb-2" />
            <span className="font-semibold text-center">QR Attendance</span>
          </button>
          
          <button 
            onClick={() => setCurrentScreen('history')}
            className="bg-white border-2 border-green-600 text-green-600 p-6 rounded-2xl flex flex-col items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-1"
          >
            <History className="w-8 h-8 mb-2" />
            <span className="font-semibold text-center">Attendance History</span>
          </button>
          
          <button className="bg-white border-2 border-green-600 text-green-600 p-6 rounded-2xl flex flex-col items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-1">
            <User className="w-8 h-8 mb-2" />
            <span className="font-semibold text-center">Profile</span>
          </button>
          
          <button 
            onClick={() => {
              setIsLoggedIn(false);
              setCurrentScreen('login');
            }}
            className="bg-red-500 hover:bg-red-600 text-white p-6 rounded-2xl flex flex-col items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-1"
          >
            <LogOut className="w-8 h-8 mb-2" />
            <span className="font-semibold text-center">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );

  const ClassSelectionScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-6">
      <div className="max-w-md mx-auto">
        <button 
          onClick={() => setCurrentScreen('dashboard')}
          className="text-green-600 font-semibold mb-6 flex items-center hover:text-green-700 transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5 mr-1" /> Back to Dashboard
        </button>
        
        <div className="bg-white rounded-3xl shadow-xl p-6 border border-green-100">
          <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">Select Class & Schedule</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
              <select 
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Select a class</option>
                {mockClasses.map(cls => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Schedule</label>
              <select 
                value={selectedSchedule}
                onChange={(e) => setSelectedSchedule(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Select a schedule</option>
                {mockSchedules.map(schedule => (
                  <option key={schedule} value={schedule}>{schedule}</option>
                ))}
              </select>
            </div>
            
            <button 
              onClick={() => {
                if (selectedClass && selectedSchedule) {
                  setCurrentScreen('scanner');
                }
              }}
              disabled={!selectedClass || !selectedSchedule}
              className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${
                selectedClass && selectedSchedule 
                  ? 'bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transform hover:-translate-y-1' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Start Scan
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const ScannerScreen = () => (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-green-100/20 to-green-200/20"></div>
      
      {/* Camera simulation */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="w-64 h-64 border-4 border-green-500 rounded-lg flex items-center justify-center bg-black/10 backdrop-blur-sm">
            <div className="text-center">
              <Camera className="w-16 h-16 text-green-600 mx-auto mb-4 animate-pulse" />
              <p className="text-green-800 font-semibold">Point camera at QR Code</p>
            </div>
          </div>
          
          {/* QR Code simulation buttons */}
          <div className="mt-6 space-y-2">
            {Object.entries(mockStudents).map(([id, student]) => (
              <button
                key={id}
                onClick={() => simulateScan(id)}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-sm transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-1"
              >
                Scan {student.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <button 
        onClick={() => setCurrentScreen('classSelection')}
        className="absolute top-6 left-6 bg-white bg-opacity-80 p-2 rounded-full shadow-md hover:bg-opacity-100 transition-all duration-200"
      >
        <ArrowLeft className="w-5 h-5 text-green-600" />
      </button>
      
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white bg-opacity-90 px-6 py-3 rounded-full shadow-md">
        <p className="text-green-800 font-semibold">Scanning for {selectedClass} - {selectedSchedule}</p>
      </div>
    </div>
  );

  const ResultPopup = ({ result, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-green-100">
        <div className="text-center">
          {result.type === 'success' ? (
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          ) : (
            <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          )}
          
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            {result.type === 'success' ? 'Success!' : 'Error!'}
          </h3>
          
          <p className="text-gray-600 mb-4">{result.message}</p>
          
          {result.student && (
            <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-200">
              <p className="font-semibold text-lg">{result.student.name}</p>
              <p className="text-sm text-gray-600">{result.student.class}</p>
              <p className="text-sm text-gray-600 flex items-center mt-2">
                <Clock className="w-4 h-4 mr-2" />
                {result.time}
              </p>
            </div>
          )}
          
          <button
            onClick={onClose}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-xl font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-1"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );

  const HistoryScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-6">
      <div className="max-w-md mx-auto">
        <button 
          onClick={() => setCurrentScreen('dashboard')}
          className="text-green-600 font-semibold mb-6 flex items-center hover:text-green-700 transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5 mr-1" /> Back to Dashboard
        </button>
        
        <div className="bg-white rounded-3xl shadow-xl p-6 border border-green-100">
          <h2 className="text-2xl font-bold text-green-800 mb-6">Attendance History</h2>
          
          {scannedStudents.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No attendance records yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {scannedStudents.map((student, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors duration-200">
                  <div>
                    <p className="font-semibold">{student.name}</p>
                    <p className="text-sm text-gray-600">{student.class}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">{student.time}</p>
                    <span className="inline-block px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold mt-1">
                      Present
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const NotificationScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-6">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-3xl shadow-xl p-6 border border-green-100">
          <div className="text-center mb-6">
            <AlertCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-800">Parent Notification</h2>
          </div>
          
          {notification ? (
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl mb-4">
              <p className="text-blue-800">{notification.message}</p>
              <div className="mt-3 text-sm text-blue-600">
                <p>Sent to parent's phone</p>
                <p>{new Date().toLocaleDateString()}</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600">No notifications generated yet</p>
            </div>
          )}
          
          <button 
            onClick={() => setCurrentScreen('scanner')}
            className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-xl font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-1"
          >
            Back to Scanner
          </button>
        </div>
      </div>
    </div>
  );

  // Handle result popup close
  const handleResultClose = () => {
    setShowResult(null);
    if (notification) {
      setCurrentScreen('notification');
    }
  };

  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'login':
        return <LoginScreen />;
      case 'dashboard':
        return <DashboardScreen />;
      case 'classSelection':
        return <ClassSelectionScreen />;
      case 'scanner':
        return <ScannerScreen />;
      case 'history':
        return <HistoryScreen />;
      case 'notification':
        return <NotificationScreen />;
      default:
        return <SplashScreen />;
    }
  };

  return (
    <div className="font-sans antialiased">
      {renderScreen()}
      
      {/* Result Popup */}
      {showResult && (
        <ResultPopup 
          result={showResult} 
          onClose={handleResultClose} 
        />
      )}
    </div>
  );
};

export default App;
