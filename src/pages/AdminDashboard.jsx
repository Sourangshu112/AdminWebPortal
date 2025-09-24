import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Users, UserPlus, BookOpen, Calendar, MapPin, GraduationCap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [studentForm, setStudentForm] = useState({
    name: '', age: '', rollNumber: '', department: '', admissionYear: ''
  });
  
  const [teacherForm, setTeacherForm] = useState({
    teacherId: '', name: '', department: '', subject: ''
  });
  
  const [subjectForm, setSubjectForm] = useState({
    department: '', semester: '', subjectName: '', subjectCode: ''
  });

  const handleAddStudent = (e) => {
    e.preventDefault();
    console.log('Student added:', studentForm);
    // Reset form
    setStudentForm({ name: '', age: '', rollNumber: '', department: '', admissionYear: '' });
  };

  const handleAddTeacher = (e) => {
    e.preventDefault();
    console.log('Teacher added:', teacherForm);
    // Reset form
    setTeacherForm({ teacherId: '', name: '', department: '', subject: '' });
  };

  const handleAddSubject = (e) => {
    e.preventDefault();
    console.log('Subject added:', subjectForm);
    // Reset form
    setSubjectForm({ department: '', semester: '', subjectName: '', subjectCode: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 p-6">
      <div className="container max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          </div>
          <Button variant="outline" onClick={()=>navigate('/')}>Logout</Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Add Student */}
          <Dialog>
            <DialogTrigger asChild>
              <Card className="cursor-pointer hover:shadow-medium transition-all duration-300 bg-gradient-card border-0">
                <CardHeader className="text-center">
                  <Users className="w-12 h-12 text-primary mx-auto mb-2" />
                  <CardTitle>Add Student</CardTitle>
                  <CardDescription>Register new students to the system</CardDescription>
                </CardHeader>
              </Card>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Student</DialogTitle>
                <DialogDescription>Enter student details to register them in the system.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddStudent} className="space-y-4">
                <div>
                  <Label htmlFor="studentName">Student Name</Label>
                  <Input
                    id="studentName"
                    value={studentForm.name}
                    onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                    placeholder="Enter full name"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      value={studentForm.age}
                      onChange={(e) => setStudentForm({ ...studentForm, age: e.target.value })}
                      placeholder="Age"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="rollNumber">Roll Number</Label>
                    <Input
                      id="rollNumber"
                      value={studentForm.rollNumber}
                      onChange={(e) => setStudentForm({ ...studentForm, rollNumber: e.target.value })}
                      placeholder="Roll No."
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="department">Department</Label>
                  <Select onValueChange={(value) => setStudentForm({ ...studentForm, department: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cse">Computer Science</SelectItem>
                      <SelectItem value="ece">Electrical</SelectItem>
                      <SelectItem value="mech">Mechanical</SelectItem>
                      <SelectItem value="civil">Civil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="admissionYear">Admission Year</Label>
                  <Input
                    id="admissionYear"
                    type="number"
                    value={studentForm.admissionYear}
                    onChange={(e) => setStudentForm({ ...studentForm, admissionYear: e.target.value })}
                    placeholder="2024"
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-gradient-primary">Add Student</Button>
              </form>
            </DialogContent>
          </Dialog>

          {/* Add Teacher */}
          <Dialog>
            <DialogTrigger asChild>
              <Card className="cursor-pointer hover:shadow-medium transition-all duration-300 bg-gradient-card border-0">
                <CardHeader className="text-center">
                  <UserPlus className="w-12 h-12 text-primary mx-auto mb-2" />
                  <CardTitle>Add Teacher</CardTitle>
                  <CardDescription>Register teaching faculty members</CardDescription>
                </CardHeader>
              </Card>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Teacher</DialogTitle>
                <DialogDescription>Enter teacher details to add them to the system.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddTeacher} className="space-y-4">
                <div>
                  <Label htmlFor="teacherId">Teacher ID</Label>
                  <Input
                    id="teacherId"
                    value={teacherForm.teacherId}
                    onChange={(e) => setTeacherForm({ ...teacherForm, teacherId: e.target.value })}
                    placeholder="T001"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="teacherName">Teacher Name</Label>
                  <Input
                    id="teacherName"
                    value={teacherForm.name}
                    onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
                    placeholder="Enter full name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="teacherDept">Department</Label>
                  <Select onValueChange={(value) => setTeacherForm({ ...teacherForm, department: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cse">Computer Science</SelectItem>
                      <SelectItem value="ece">Electrical</SelectItem>
                      <SelectItem value="mech">Mechanical</SelectItem>
                      <SelectItem value="civil">Civil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    value={teacherForm.subject}
                    onChange={(e) => setTeacherForm({ ...teacherForm, subject: e.target.value })}
                    placeholder="Primary subject"
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-gradient-primary">Add Teacher</Button>
              </form>
            </DialogContent>
          </Dialog>

          {/* Add Subject */}
          <Dialog>
            <DialogTrigger asChild>
              <Card className="cursor-pointer hover:shadow-medium transition-all duration-300 bg-gradient-card border-0">
                <CardHeader className="text-center">
                  <BookOpen className="w-12 h-12 text-primary mx-auto mb-2" />
                  <CardTitle>Add Subject</CardTitle>
                  <CardDescription>Create new course subjects</CardDescription>
                </CardHeader>
              </Card>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Subject</DialogTitle>
                <DialogDescription>Define a new subject for the curriculum.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddSubject} className="space-y-4">
                <div>
                  <Label htmlFor="subjectDept">Department</Label>
                  <Select onValueChange={(value) => setSubjectForm({ ...subjectForm, department: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cse">Computer Science</SelectItem>
                      <SelectItem value="ece">Electrical</SelectItem>
                      <SelectItem value="mech">Mechanical</SelectItem>
                      <SelectItem value="civil">Civil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="semester">Semester</Label>
                  <Select onValueChange={(value) => setSubjectForm({ ...subjectForm, semester: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select semester" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1,2,3,4,5,6,7,8].map(sem => (
                        <SelectItem key={sem} value={sem.toString()}>Semester {sem}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="subjectName">Subject Name</Label>
                  <Input
                    id="subjectName"
                    value={subjectForm.subjectName}
                    onChange={(e) => setSubjectForm({ ...subjectForm, subjectName: e.target.value })}
                    placeholder="Data Structures"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="subjectCode">Subject Code</Label>
                  <Input
                    id="subjectCode"
                    value={subjectForm.subjectCode}
                    onChange={(e) => setSubjectForm({ ...subjectForm, subjectCode: e.target.value })}
                    placeholder="CS301"
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-gradient-primary">Add Subject</Button>
              </form>
            </DialogContent>
          </Dialog>

          {/* Add Timetable */}
          <Card className="cursor-pointer hover:shadow-medium transition-all duration-300 bg-gradient-card border-0">
            <CardHeader className="text-center">
              <Calendar className="w-12 h-12 text-primary mx-auto mb-2" />
              <CardTitle>Add Timetable</CardTitle>
              <CardDescription>Create class schedules</CardDescription>
            </CardHeader>
          </Card>

          {/* Mark Boundary */}
          <Card className="cursor-pointer hover:shadow-medium transition-all duration-300 bg-gradient-card border-0" onClick={() => navigate('/mark-boundary')}>
            <CardHeader className="text-center">
              <MapPin className="w-12 h-12 text-primary mx-auto mb-2" />
              <CardTitle>Mark Boundary</CardTitle>
              <CardDescription>Define college campus area</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;