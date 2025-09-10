import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Button } from './ui/button.jsx';
import { Input } from './ui/input.jsx';
import { Label } from './ui/label.jsx';
import { Textarea } from './ui/textarea.jsx';
import { Badge } from './ui/badge.jsx';
import { Progress } from './ui/progress.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs.jsx';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  Droplets, 
  Camera, 
  MapPin, 
  TrendingDown, 
  Award, 
  Leaf, 
  Target,
  BookOpen,
  Upload,
  CheckCircle,
  Star
} from 'lucide-react';

const personalUsageData = [
  { month: 'Jan', usage: 45, average: 52 },
  { month: 'Feb', usage: 42, average: 52 },
  { month: 'Mar', usage: 38, average: 52 },
  { month: 'Apr', usage: 35, average: 52 },
  { month: 'May', usage: 33, average: 52 },
  { month: 'Jun', usage: 30, average: 52 },
];

const conservationTips = [
  {
    id: 1,
    title: 'Install Low-Flow Showerheads',
    description: 'Can save up to 2,700 gallons per year for a family of four',
    potential: '15-20%',
    difficulty: 'Easy',
    completed: false,
  },
  {
    id: 2,
    title: 'Fix Leaky Faucets',
    description: 'A single dripping faucet can waste over 3,000 gallons annually',
    potential: '10-15%',
    difficulty: 'Easy',
    completed: true,
  },
  {
    id: 3,
    title: 'Collect Rainwater',
    description: 'Use collected rainwater for garden irrigation',
    potential: '25-30%',
    difficulty: 'Medium',
    completed: false,
  },
];

const badges = [
  { name: 'Water Saver', description: 'Reduced consumption by 20%', earned: true, icon: Award },
  { name: 'Leak Hunter', description: 'Reported 5 community leaks', earned: true, icon: Target },
  { name: 'Green Thumb', description: 'Implemented rainwater harvesting', earned: false, icon: Leaf },
  { name: 'Community Hero', description: 'Helped 10 neighbors', earned: false, icon: Star },
];

const resources = [
  {
    title: 'Complete Guide to Rainwater Harvesting',
    type: 'PDF Guide',
    description: 'Step-by-step instructions for setting up your own rainwater collection system',
    downloadUrl: '#',
  },
  {
    title: 'Native Plant Water-Wise Garden',
    type: 'Video Series',
    description: 'Learn how to create beautiful gardens that require minimal water',
    downloadUrl: '#',
  },
  {
    title: 'DIY Greywater System',
    type: 'Interactive Guide',
    description: 'Reuse water from sinks and showers for irrigation',
    downloadUrl: '#',
  },
];

export function CitizenPortal() {
  const [reportForm, setReportForm] = useState({
    description: '',
    location: '',
    severity: 'Medium',
    image: null,
  });

  const [currentTab, setCurrentTab] = useState('dashboard');

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setReportForm({ ...reportForm, image: file });
    }
  };

  const handleSubmitReport = () => {
    // Mock submission
    alert('Leak report submitted successfully! We\'ll investigate within 24 hours.');
    setReportForm({ description: '', location: '', severity: 'Medium', image: null });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Citizen Water Portal</h1>
          <p className="text-lg text-gray-600">Track your usage, earn rewards, and help conserve water</p>
        </div>

        <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="dashboard">My Dashboard</TabsTrigger>
            <TabsTrigger value="report">Report Issue</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-8">
            {/* Personal Water Usage */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplets className="h-5 w-5 text-primary" />
                  Personal Water Usage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={personalUsageData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="usage" fill="#1e3a8a" />
                        <Bar dataKey="average" fill="#e5e7eb" />
                      </BarChart>
                    </ResponsiveContainer>
                    <div className="flex justify-center gap-4 mt-4">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-primary rounded"></div>
                        <span className="text-sm">Your Usage (gallons)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-gray-300 rounded"></div>
                        <span className="text-sm">City Average</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-secondary/10 rounded-lg">
                      <h3 className="font-bold text-secondary">This Month</h3>
                      <p className="text-2xl font-bold">30 gallons</p>
                      <p className="text-sm text-gray-600">42% below average</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h3 className="font-bold text-green-700">Savings</h3>
                      <p className="text-2xl font-bold">$47</p>
                      <p className="text-sm text-gray-600">Money saved this year</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Conservation Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingDown className="h-5 w-5 text-secondary" />
                  Personalized Conservation Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {conservationTips.map((tip) => (
                    <div key={tip.id} className="flex items-start gap-4 p-4 border rounded-lg">
                      <div className="mt-1">
                        {tip.completed ? (
                          <CheckCircle className="h-5 w-5 text-secondary" />
                        ) : (
                          <div className="h-5 w-5 border-2 border-gray-300 rounded"></div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-medium ${tip.completed ? 'line-through text-gray-500' : ''}`}>
                          {tip.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">{tip.description}</p>
                        <div className="flex gap-2 mt-2">
                          <Badge variant="outline">Save {tip.potential}</Badge>
                          <Badge variant={tip.difficulty === 'Easy' ? 'secondary' : 'default'}>
                            {tip.difficulty}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Gamification */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  Achievements & Badges
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {badges.map((badge, index) => (
                    <div key={index} className={`p-4 rounded-lg border-2 ${badge.earned ? 'border-secondary bg-secondary/10' : 'border-gray-200 bg-gray-50'}`}>
                      <div className="text-center">
                        <badge.icon className={`h-8 w-8 mx-auto mb-2 ${badge.earned ? 'text-secondary' : 'text-gray-400'}`} />
                        <h3 className="font-medium">{badge.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">{badge.description}</p>
                        {badge.earned && (
                          <Badge className="mt-2 bg-secondary">Earned</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Progress to next level</span>
                    <span className="text-sm text-gray-600">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="report" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Report a Water Leak
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        placeholder="Enter street address or landmark"
                        value={reportForm.location}
                        onChange={(e) => setReportForm({ ...reportForm, location: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="severity">Severity Level</Label>
                      <select
                        id="severity"
                        className="w-full p-2 border border-gray-300 rounded-md"
                        value={reportForm.severity}
                        onChange={(e) => setReportForm({ ...reportForm, severity: e.target.value })}
                      >
                        <option value="Low">Low - Minor drip</option>
                        <option value="Medium">Medium - Steady leak</option>
                        <option value="High">High - Major burst</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Describe the leak in detail..."
                        value={reportForm.description}
                        onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                        rows={4}
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <Label htmlFor="image">Upload Photo/Video</Label>
                  <div className="mt-2 flex items-center gap-4">
                    <Input
                      id="image"
                      type="file"
                      accept="image/*,video/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <Button
                      variant="outline"
                      onClick={() => document.getElementById('image')?.click()}
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      {reportForm.image ? 'Change Media' : 'Add Photo/Video'}
                    </Button>
                    {reportForm.image && (
                      <span className="text-sm text-gray-600">{reportForm.image.name}</span>
                    )}
                  </div>
                </div>
                <Button onClick={handleSubmitReport} className="w-full">
                  <Upload className="h-4 w-4 mr-2" />
                  Submit Report
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resources" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Water Conservation Resources
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {resources.map((resource, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-medium">{resource.title}</h3>
                        <Badge variant="outline">{resource.type}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">{resource.description}</p>
                      <Button variant="outline" size="sm" className="w-full">
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}