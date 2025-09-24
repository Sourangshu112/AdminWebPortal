import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GraduationCap, Users, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CollegeAuth = () => {
  const navigate = useNavigate();
  const [collegeName, setCollegeName] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [teacherEmail, setTeacherEmail] = useState('');
  const [teacherPassword, setTeacherPassword] = useState('');

  const handleCollegeRegistration = (e) => {
    e.preventDefault();
    // This would normally save to database via Supabase
    console.log('College registered:', { collegeName, adminEmail });
    navigate('/admin-dashboard');
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    // This would normally authenticate via Supabase
    console.log('Admin login:', { adminEmail, adminPassword });
    navigate('/admin-dashboard');
  };

  const handleTeacherLogin = (e) => {
    e.preventDefault();
    // This would normally authenticate via Supabase
    console.log('Teacher login:', { teacherEmail, teacherPassword });
    navigate('/teacher-dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="container max-w-6xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <h1 className="text-4xl font-bold text-black">ClassTrack</h1>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {/* College Registration */}
          <Card className="shadow-strong backdrop-blur-sm bg-card/95">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl flex items-center justify-center gap-2">
                <BookOpen className="w-6 h-6" />
                Register New College
              </CardTitle>
              <CardDescription>
                Set up your institution's management system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCollegeRegistration} className="space-y-4">
                <div>
                  <Label htmlFor="collegeName">College Name</Label>
                  <Input
                    id="collegeName"
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    placeholder="Enter college name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="adminEmail">Admin Email</Label>
                  <Input
                    id="adminEmail"
                    type="email"
                    value={newAdminEmail}
                    onChange={(e) => setNewAdminEmail(e.target.value)}
                    placeholder="admin@college.edu"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="adminPassword">Admin Password</Label>
                  <Input
                    id="adminPassword"
                    type="password"
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    placeholder="Create secure password"
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90">
                  Register College
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Login Panel */}
          <Card className="shadow-strong backdrop-blur-sm bg-card/95">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl flex items-center justify-center gap-2">
                <Users className="w-6 h-6" />
                Login to System
              </CardTitle>
              <CardDescription>
                Access your college management dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="admin" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="admin">Admin Login</TabsTrigger>
                  <TabsTrigger value="teacher">Teacher Login</TabsTrigger>
                </TabsList>

                <TabsContent value="admin">
                  <form onSubmit={handleAdminLogin} className="space-y-4">
                    <div>
                      <Label htmlFor="adminLoginEmail">Email</Label>
                      <Input
                        id="adminLoginEmail"
                        type="email"
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        placeholder="admin@college.edu"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="adminLoginPassword">Password</Label>
                      <Input
                        id="adminLoginPassword"
                        type="password"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        placeholder="Enter password"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90">
                      Login as Admin
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="teacher">
                  <form onSubmit={handleTeacherLogin} className="space-y-4">
                    <div>
                      <Label htmlFor="teacherEmail">Email</Label>
                      <Input
                        id="teacherEmail"
                        type="email"
                        value={teacherEmail}
                        onChange={(e) => setTeacherEmail(e.target.value)}
                        placeholder="teacher@college.edu"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="teacherPassword">Password</Label>
                      <Input
                        id="teacherPassword"
                        type="password"
                        value={teacherPassword}
                        onChange={(e) => setTeacherPassword(e.target.value)}
                        placeholder="Enter password"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90">
                      Login as Teacher
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CollegeAuth;