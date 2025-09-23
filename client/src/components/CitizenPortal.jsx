import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Badge } from './ui/badge.jsx';
import { Progress } from './ui/progress.jsx';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { 
  Droplets, 
  Car, 
  Award, 
  Leaf, 
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  MapPin,
  Users,
  Zap,
  Shield
} from 'lucide-react';

// Water usage data
const waterUsageData = [
  { month: 'Jan', usage: 45, target: 40, savings: 5 },
  { month: 'Feb', usage: 42, target: 40, savings: 8 },
  { month: 'Mar', usage: 38, target: 40, savings: 12 },
  { month: 'Apr', usage: 35, target: 40, savings: 15 },
  { month: 'May', usage: 33, target: 40, savings: 17 },
  { month: 'Jun', usage: 30, target: 40, savings: 20 },
];

// Transport usage data
const transportData = [
  { day: 'Mon', publicTransport: 2, privateVehicle: 1 },
  { day: 'Tue', publicTransport: 3, privateVehicle: 0 },
  { day: 'Wed', publicTransport: 2, privateVehicle: 1 },
  { day: 'Thu', publicTransport: 4, privateVehicle: 0 },
  { day: 'Fri', publicTransport: 3, privateVehicle: 1 },
  { day: 'Sat', publicTransport: 1, privateVehicle: 2 },
  { day: 'Sun', publicTransport: 0, privateVehicle: 3 },
];

// Savings breakdown
const savingsData = [
  { name: 'Water Conservation', value: 1200, color: '#3b82f6' },
  { name: 'Public Transport', value: 800, color: '#10b981' },
  { name: 'Energy Efficiency', value: 600, color: '#f59e0b' },
  { name: 'Waste Reduction', value: 400, color: '#8b5cf6' },
];

const greenBadges = [
  { 
    name: 'Water Saver', 
    description: 'Saved 20+ gallons this month', 
    earned: true, 
    icon: Droplets,
    earnedDate: 'June 2025'
  },
  { 
    name: 'Eco Commuter', 
    description: 'Used public transport 15+ times', 
    earned: true, 
    icon: Car,
    earnedDate: 'May 2025'
  },
  { 
    name: 'Green Champion', 
    description: 'Achieved all conservation goals', 
    earned: false, 
    icon: Award,
    progress: 75
  },
  { 
    name: 'Carbon Neutral', 
    description: 'Zero carbon footprint this month', 
    earned: false, 
    icon: Leaf,
    progress: 60
  },
];

const monthlyGoals = [
  { category: 'Water Savings', current: 18, target: 20, unit: 'gallons' },
  { category: 'Public Transport', current: 22, target: 25, unit: 'trips' },
  { category: 'Energy Conservation', current: 15, target: 20, unit: 'kWh' },
  { category: 'Waste Reduction', current: 8, target: 10, unit: 'kg' },
];

export function CitizenPortal() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Citizen Dashboard</h1>
          <p className="text-lg text-gray-600">Track your environmental impact and earn green badges</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100">Water Saved</p>
                  <p className="text-3xl font-bold">142L</p>
                  <p className="text-blue-100 text-sm">This month</p>
                </div>
                <Droplets className="h-12 w-12 text-blue-100" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100">Transport Savings</p>
                  <p className="text-3xl font-bold">₹2,400</p>
                  <p className="text-green-100 text-sm">This month</p>
                </div>
                <Car className="h-12 w-12 text-green-100" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100">Green Score</p>
                  <p className="text-3xl font-bold">87</p>
                  <p className="text-purple-100 text-sm">+12 from last month</p>
                </div>
                <Leaf className="h-12 w-12 text-purple-100" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100">Badges Earned</p>
                  <p className="text-3xl font-bold">12</p>
                  <p className="text-orange-100 text-sm">2 new this month</p>
                </div>
                <Award className="h-12 w-12 text-orange-100" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Water Management Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Droplets className="h-5 w-5 text-blue-500" />
                Water Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={waterUsageData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="usage" stroke="#3b82f6" strokeWidth={2} />
                  <Line type="monotone" dataKey="target" stroke="#ef4444" strokeDasharray="5 5" />
                  <Line type="monotone" dataKey="savings" stroke="#10b981" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span>Usage (L)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded border-dashed border-2"></div>
                  <span>Target</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span>Savings</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Transport Usage Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Car className="h-5 w-5 text-green-500" />
                Transport Usage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={transportData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="publicTransport" fill="#10b981" />
                  <Bar dataKey="privateVehicle" fill="#f59e0b" />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span>Public Transport</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                  <span>Private Vehicle</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Green Badges Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-green-500" />
              Green Badges & Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {greenBadges.map((badge, index) => (
                <div key={index} className={`p-4 rounded-lg border-2 transition-all ${
                  badge.earned 
                    ? 'border-green-500 bg-green-50 shadow-lg' 
                    : 'border-gray-200 bg-gray-50'
                }`}>
                  <div className="text-center">
                    <badge.icon className={`h-10 w-10 mx-auto mb-2 ${
                      badge.earned ? 'text-green-500' : 'text-gray-400'
                    }`} />
                    <h3 className="font-medium">{badge.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{badge.description}</p>
                    {badge.earned ? (
                      <div className="mt-2">
                        <Badge className="bg-green-500">Earned</Badge>
                        <p className="text-xs text-green-600 mt-1">{badge.earnedDate}</p>
                      </div>
                    ) : (
                      <div className="mt-2">
                        <Progress value={badge.progress} className="h-2" />
                        <p className="text-xs text-gray-500 mt-1">{badge.progress}% Complete</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Goals & Savings Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Monthly Goals */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-purple-500" />
                Monthly Goals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyGoals.map((goal, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{goal.category}</span>
                      <span className="text-sm text-gray-600">
                        {goal.current}/{goal.target} {goal.unit}
                      </span>
                    </div>
                    <Progress value={(goal.current / goal.target) * 100} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Savings Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-yellow-500" />
                Savings Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={savingsData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {savingsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `₹${value}`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-4 text-sm">
                {savingsData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded" 
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="truncate">{item.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}