import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { QrCode, Users, CheckCircle, XCircle, Clock, GraduationCap } from 'lucide-react';
import QRCode from 'react-qr-code';
import { useNavigate } from 'react-router-dom';

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const [attendanceForm, setAttendanceForm] = useState({
    subject: '', date: new Date().toISOString().split('T')[0]
  });
  
  const [isAttendanceActive, setIsAttendanceActive] = useState(false);
  const [qrCode, setQrCode] = useState('');
  
  // Mock student data
  const [students] = useState([
    { id: 1, name: 'Sourangshu Ghosh', rollNo: '001', status: 'present' },
    { id: 2, name: 'Sk Ramij', rollNo: '002', status: 'unmarked' },
    { id: 3, name: 'Kaustav Ghosh', rollNo: '003', status: 'present' },
    { id: 4, name: 'Shalu Priya', rollNo: '004', status: 'unmarked' },
    { id: 5, name: 'Urmi Singha', rollNo: '005', status: 'unmarked' },
    { id: 6, name: 'Debankur Dey', rollNo: '006', status: 'present' },
  ]);

  const handleStartAttendance = (e) => {
    e.preventDefault();
    // Generate QR code data from the form
    const qrData = JSON.stringify({
      subject: attendanceForm.subject,
      date: attendanceForm.date,
      timestamp: Date.now()
    });
    setQrCode(qrData);
    setIsAttendanceActive(true);
    console.log('Attendance started:', attendanceForm);
  };

  const handleCloseAttendance = () => {
    setIsAttendanceActive(false);
    setQrCode('');
    console.log('Attendance closed, unmarked students marked absent');
  };

  const toggleStudentAttendance = (studentId) => {
    // In a real app, this would update the backend
    console.log('Toggled attendance for student:', studentId);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'absent':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return 'bg-green-100 text-green-800';
      case 'absent':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="container max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">Teacher Dashboard</h1>
          </div>
          <Button variant="outline" onClick={()=>navigate('/')}>Logout</Button>
        </div>

        {!isAttendanceActive ? (
          <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Take Attendance */}
            <Dialog>
              <DialogTrigger asChild>
                <Card className="cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <CardHeader className="text-center p-8">
                    <QrCode className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
                    <CardTitle className="text-2xl">Take Attendance</CardTitle>
                    <CardDescription>Generate QR code for student attendance</CardDescription>
                  </CardHeader>
                </Card>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Start Attendance Session</DialogTitle>
                  <DialogDescription>Select subject and date to begin attendance tracking.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleStartAttendance} className="space-y-4 py-4">
                  <div>
                    <Label htmlFor="subject" className="text-right">Subject</Label>
                    <Select onValueChange={(value) => setAttendanceForm({ ...attendanceForm, subject: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Physics">Physics</SelectItem>
                        <SelectItem value="Chemistry">Chemistry</SelectItem>
                        <SelectItem value="Mathematics">Mathematics</SelectItem>
                        <SelectItem value="Computer">Computer</SelectItem>
                        <SelectItem value="Basic Electrical">Basic Electrical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="date" className="text-right">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={attendanceForm.date}
                      onChange={(e) => setAttendanceForm({ ...attendanceForm, date: e.target.value })}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white" disabled={!attendanceForm.subject}>
                    Start Attendance
                  </Button>
                </form>
              </DialogContent>
            </Dialog>

            {/* View Reports */}
            <Card className="cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <CardHeader className="text-center p-8">
                <Users className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
                <CardTitle className="text-2xl">View Reports</CardTitle>
                <CardDescription>Check attendance statistics and reports</CardDescription>
              </CardHeader>
            </Card>
          </div>
        ) : (
          /* Live Attendance View */
          <div className="grid lg:grid-cols-2 gap-6">
            {/* QR Code Section */}
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-2">
                  <QrCode className="w-6 h-6" />
                  Attendance QR Code
                </CardTitle>
                <CardDescription>Students scan this code to mark attendance</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center">
                <div className="bg-white p-4 rounded-lg shadow-md inline-block">
                  {/* UPDATED: This now correctly uses the qrCode state variable */}
                  {qrCode && (
                    <QRCode value={qrCode} size={200} />
                  )}
                </div>
                <div className="mt-6 space-y-2 text-center">
                  <p className="font-medium text-lg">Subject: <span className="font-bold text-indigo-600">{attendanceForm.subject}</span></p>
                  <p className="text-muted-foreground">Date: {attendanceForm.date}</p>
                  <Badge className="bg-green-100 text-green-800">
                    Session Active
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Student List Section */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-6 h-6" />
                    Live Attendance
                  </CardTitle>
                  <Button 
                    onClick={handleCloseAttendance}
                    variant="destructive"
                    size="sm"
                  >
                    Close Attendance
                  </Button>
                </div>
                <CardDescription>Real-time attendance status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                  {students.map((student) => (
                    <div 
                      key={student.id}
                      className="flex items-center justify-between p-3 rounded-lg border bg-gray-50 hover:bg-gray-100 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        {getStatusIcon(student.status)}
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">Roll: {student.rollNo}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`${getStatusColor(student.status)} capitalize`}>
                          {student.status}
                        </Badge>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleStudentAttendance(student.id)}
                        >
                          Mark Present
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t">
                  <div className="flex justify-between text-sm font-medium">
                    <span>Present: {students.filter(s => s.status === 'present').length}</span>
                    <span>Unmarked: {students.filter(s => s.status === 'unmarked').length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};
export default TeacherDashboard;
