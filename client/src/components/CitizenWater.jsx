import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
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
  Star,
  Gift,
  Calendar,
  Users,
  Lightbulb,
  Trophy,
  Plus,
  Brain
} from 'lucide-react';

// Weekly usage data
const weeklyUsageData = [
  { week: 'Week 1', current: 28, previous: 35, neighbor: 32 },
  { week: 'Week 2', current: 25, previous: 33, neighbor: 30 },
  { week: 'Week 3', current: 22, previous: 31, neighbor: 29 },
  { week: 'Week 4', current: 20, previous: 29, neighbor: 27 },
];

// Monthly comparison data
const monthlyComparison = [
  { month: 'Oct 2024', usage: 120, neighborAvg: 135, cityAvg: 140 },
  { month: 'Nov 2024', usage: 110, neighborAvg: 130, cityAvg: 138 },
  { month: 'Dec 2024', usage: 95, neighborAvg: 125, cityAvg: 135 },
  { month: 'Jan 2025', usage: 85, neighborAvg: 120, cityAvg: 132 },
];

// AI suggestions based on usage patterns
const aiSuggestions = [
  {
    id: 1,
    type: 'urgent',
    title: 'Peak Usage Alert',
    message: 'Your Tuesday usage is 40% higher than other days. Check for leaks in bathroom fixtures.',
    action: 'Schedule leak inspection',
    impact: 'Save 15-20 gallons/week'
  },
  {
    id: 2,
    type: 'tip',
    title: 'Smart Timing',
    message: 'Run dishwasher and washing machine during off-peak hours (10 PM - 6 AM) for better efficiency.',
    action: 'Set timer reminders',
    impact: 'Reduce costs by 25%'
  },
  {
    id: 3,
    type: 'weather',
    title: 'Rain Forecast',
    message: 'Heavy rain expected this weekend. Skip watering your garden for 3 days.',
    action: 'Adjust irrigation schedule',
    impact: 'Save 30-50 gallons'
  }
];

// Green badges system
const greenBadges = [
  { name: 'Water Warrior', description: 'Used 30% less water than neighbors', earned: true, level: 'Gold', points: 500 },
  { name: 'Leak Detective', description: 'Reported and fixed 3 leaks', earned: true, level: 'Silver', points: 300 },
  { name: 'Eco Champion', description: '6 months of consistent conservation', earned: true, level: 'Platinum', points: 750 },
  { name: 'Rain Harvester', description: 'Collected 1000+ gallons rainwater', earned: false, level: 'Bronze', points: 200 },
  { name: 'Community Hero', description: 'Helped 15 neighbors save water', earned: false, level: 'Diamond', points: 1000 },
];

// Gift conversion chart
const giftOptions = [
  { name: 'Starbucks Gift Card', points: 500, available: true, icon: '☕' },
  { name: 'Amazon Voucher $25', points: 750, available: true, icon: '🛒' },
  { name: 'Local Restaurant Coupon', points: 600, available: true, icon: '🍽️' },
  { name: 'Movie Theater Tickets', points: 800, available: true, icon: '🎬' },
  { name: 'Eco-Friendly Products Kit', points: 400, available: true, icon: '🌱' },
  { name: 'Smart Water Monitor Device', points: 1200, available: false, icon: '📱' },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export  function CitizenWater() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [weeklyUsage, setWeeklyUsage] = useState('');
  const [totalPoints, setTotalPoints] = useState(1550);
  const [usageHistory, setUsageHistory] = useState([
    { day: 'Monday', usage: 18 },
    { day: 'Tuesday', usage: 25 },
    { day: 'Wednesday', usage: 20 },
    { day: 'Thursday', usage: 22 },
    { day: 'Friday', usage: 19 },
    { day: 'Saturday', usage: 24 },
    { day: 'Sunday', usage: 21 }
  ]);

  const [reportForm, setReportForm] = useState({
    description: '',
    location: '',
    severity: 'Medium',
    image: null,
  });

  const handleUsageSubmit = () => {
    if (weeklyUsage) {
      // Simulate adding weekly usage
      const newUsage = parseInt(weeklyUsage);
      alert(`Weekly usage of ${newUsage} gallons recorded! AI analysis will be available next week.`);
      setWeeklyUsage('');
    }
  };

  const handleGiftRedeem = (gift) => {
    if (totalPoints >= gift.points) {
      setTotalPoints(totalPoints - gift.points);
      alert(`🎉 Congratulations! You've redeemed ${gift.name}. Check your email for details.`);
    }
  };

  const neighborComparison = {
    you: 95,
    neighbor1: 120,
    neighbor2: 110,
    neighbor3: 130,
    average: 118
  };

  const pieData = [
    { name: 'You', value: neighborComparison.you, color: '#00C49F' },
    { name: 'Neighbor Average', value: neighborComparison.average, color: '#8884D8' }
  ];

  return (
    <div className="min-h-screen bg-gradient-from-blue-50 to-green-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            Smart Water Citizen Portal
          </h1>
          <p className="text-lg text-gray-600">Weekly tracking • AI insights • Green rewards • Community impact</p>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full">
            <Trophy className="h-5 w-5 text-green-600" />
            <span className="font-medium text-green-800">{totalPoints} Green Points Available</span>
          </div>
        </div> */}

        <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="weekly">Weekly Entry</TabsTrigger>
            <TabsTrigger value="analysis">AI Analysis</TabsTrigger>
            <TabsTrigger value="badges">Green Badges</TabsTrigger>
            <TabsTrigger value="gifts">Gift Store</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Current Week Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100">This Week</p>
                      <p className="text-3xl font-bold">149 gal</p>
                    </div>
                    <Droplets className="h-12 w-12 text-blue-200" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100">vs Neighbors</p>
                      <p className="text-3xl font-bold">-22%</p>
                    </div>
                    <Users className="h-12 w-12 text-green-200" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100">AI Score</p>
                      <p className="text-3xl font-bold">A+</p>
                    </div>
                    <Brain className="h-12 w-12 text-purple-200" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100">Money Saved</p>
                      <p className="text-3xl font-bold">$67</p>
                    </div>
                    <Award className="h-12 w-12 text-orange-200" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Daily Usage This Week */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  Daily Usage This Week
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={usageHistory}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="usage" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Neighbor Comparison Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-green-600" />
                  You vs Neighborhood Average
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="w-64 h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex-1">
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 rounded-lg">
                        <h3 className="font-bold text-green-800">🏆 Excellent Performance!</h3>
                        <p className="text-green-700">You're using 22% less water than your neighbors</p>
                        <p className="text-sm text-green-600 mt-2">
                          Your usage: {neighborComparison.you} gal/month | 
                          Neighbor avg: {neighborComparison.average} gal/month
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 border rounded-lg">
                          <p className="text-sm text-gray-600">Best Neighbor</p>
                          <p className="font-bold">{Math.min(neighborComparison.neighbor1, neighborComparison.neighbor2, neighborComparison.neighbor3)} gal</p>
                        </div>
                        <div className="p-3 border rounded-lg">
                          <p className="text-sm text-gray-600">Your Rank</p>
                          <p className="font-bold text-green-600">#1 of 4</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="weekly" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Enter This Week's Water Usage
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="weekly-usage" className="text-lg font-medium">
                      Total Weekly Usage (Gallons)
                    </Label>
                    <Input
                      id="weekly-usage"
                      type="number"
                      placeholder="Enter gallons used this week"
                      value={weeklyUsage}
                      onChange={(e) => setWeeklyUsage(e.target.value)}
                      className="mt-2 text-lg"
                    />
                    <p className="text-sm text-gray-600 mt-2">
                      💡 Check your water meter or monthly bill to get accurate readings
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h3 className="font-medium text-blue-800">Last Week</h3>
                      <p className="text-2xl font-bold text-blue-600">149 gallons</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h3 className="font-medium text-green-800">Target Range</h3>
                      <p className="text-lg font-bold text-green-600">130-150 gallons</p>
                    </div>
                  </div>
                </div>
                <Button onClick={handleUsageSubmit} className="w-full text-lg py-6">
                  <Upload className="h-5 w-5 mr-2" />
                  Submit Weekly Usage
                </Button>
              </CardContent>
            </Card>

            {/* Quick Tips for This Week */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-yellow-600" />
                  This Week's Conservation Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <h3 className="font-medium mb-2">🚿 Shorter Showers</h3>
                    <p className="text-sm text-gray-600">Reduce shower time by 2 minutes to save 20 gallons</p>
                  </div>
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <h3 className="font-medium mb-2">🌧️ Rain Collection</h3>
                    <p className="text-sm text-gray-600">Use containers to collect rainwater for plants</p>
                  </div>
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <h3 className="font-medium mb-2">🔧 Check for Leaks</h3>
                    <p className="text-sm text-gray-600">Weekly toilet and faucet inspection saves 100+ gallons</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-6">
            {/* AI Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-600" />
                  AI-Powered Insights & Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {aiSuggestions.map((suggestion) => (
                    <div key={suggestion.id} className={`p-4 rounded-lg border-l-4 ${
                      suggestion.type === 'urgent' ? 'border-red-500 bg-red-50' :
                      suggestion.type === 'tip' ? 'border-blue-500 bg-blue-50' :
                      'border-green-500 bg-green-50'
                    }`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-medium mb-1">{suggestion.title}</h3>
                          <p className="text-gray-700 mb-2">{suggestion.message}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <Badge variant="outline">{suggestion.action}</Badge>
                            <span className="text-green-600 font-medium">{suggestion.impact}</span>
                          </div>
                        </div>
                        <div className={`p-2 rounded-full ${
                          suggestion.type === 'urgent' ? 'bg-red-100' :
                          suggestion.type === 'tip' ? 'bg-blue-100' :
                          'bg-green-100'
                        }`}>
                          {suggestion.type === 'urgent' ? '⚠️' :
                           suggestion.type === 'tip' ? '💡' : '🌦️'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Monthly Trend Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingDown className="h-5 w-5 text-green-600" />
                  Monthly Usage Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyComparison}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="usage" stroke="#10B981" strokeWidth={3} name="Your Usage" />
                    <Line type="monotone" dataKey="neighborAvg" stroke="#6366F1" strokeWidth={2} name="Neighbor Avg" />
                    <Line type="monotone" dataKey="cityAvg" stroke="#EF4444" strokeWidth={2} name="City Avg" />
                  </LineChart>
                </ResponsiveContainer>
                <div className="mt-4 p-4 bg-green-50 rounded-lg">
                  <h3 className="font-bold text-green-800 mb-2">📊 AI Analysis Summary</h3>
                  <p className="text-green-700">
                    Excellent progress! You've reduced usage by 29% over 4 months. Your consistent conservation 
                    efforts are saving approximately $15/month and helping the environment. Keep up the great work!
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="badges" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-gold-600" />
                  Green Conservation Badges
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {greenBadges.map((badge, index) => (
                    <div key={index} className={`p-6 rounded-xl border-2 ${
                      badge.earned 
                        ? 'border-green-400 bg-gradient-to-br from-green-50 to-emerald-50 shadow-lg' 
                        : 'border-gray-200 bg-gray-50'
                    }`}>
                      <div className="text-center">
                        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                          badge.earned ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-500'
                        }`}>
                          {badge.level === 'Platinum' ? '🏆' :
                           badge.level === 'Gold' ? '🥇' :
                           badge.level === 'Silver' ? '🥈' :
                           badge.level === 'Bronze' ? '🥉' : '💎'}
                        </div>
                        <h3 className={`font-bold text-lg mb-2 ${badge.earned ? 'text-green-800' : 'text-gray-600'}`}>
                          {badge.name}
                        </h3>
                        <p className={`text-sm mb-3 ${badge.earned ? 'text-green-700' : 'text-gray-500'}`}>
                          {badge.description}
                        </p>
                        <div className="flex items-center justify-center gap-2">
                          <Badge className={`${
                            badge.earned ? 'bg-green-500' : 'bg-gray-400'
                          }`}>
                            {badge.level}
                          </Badge>
                          <Badge variant="outline">
                            {badge.points} pts
                          </Badge>
                        </div>
                        {badge.earned && (
                          <div className="mt-3">
                            <CheckCircle className="h-6 w-6 text-green-500 mx-auto" />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl">
                  <div className="text-center">
                    <h3 className="text-xl font-bold mb-2">Badge Progress</h3>
                    <p className="text-gray-600 mb-4">You've earned 3 out of 5 badges - keep going!</p>
                    <Progress value={60} className="h-3 mb-2" />
                    <p className="text-sm text-gray-500">Next badge: Rain Harvester (collect 200 more gallons)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="gifts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="h-5 w-5 text-purple-600" />
                  Green Points Gift Store
                </CardTitle>
                <div className="flex items-center gap-2 text-lg font-bold text-purple-700">
                  <Star className="h-5 w-5" />
                  {totalPoints} Points Available
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {giftOptions.map((gift, index) => (
                    <div key={index} className={`p-6 rounded-xl border-2 transition-all ${
                      gift.available && totalPoints >= gift.points
                        ? 'border-purple-400 bg-purple-50 hover:shadow-lg'
                        : 'border-gray-200 bg-gray-50'
                    }`}>
                      <div className="text-center">
                        <div className="text-4xl mb-3">{gift.icon}</div>
                        <h3 className="font-bold mb-2">{gift.name}</h3>
                        <div className="flex items-center justify-center gap-2 mb-4">
                          <Badge className={`${
                            totalPoints >= gift.points ? 'bg-purple-500' : 'bg-gray-400'
                          }`}>
                            {gift.points} points
                          </Badge>
                        </div>
                        <Button
                          onClick={() => handleGiftRedeem(gift)}
                          disabled={!gift.available || totalPoints < gift.points}
                          className="w-full"
                          variant={totalPoints >= gift.points ? "default" : "outline"}
                        >
                          {totalPoints >= gift.points ? 'Redeem Now' : 'Not Enough Points'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                  <h3 className="text-xl font-bold mb-4 text-center">How to Earn More Points</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-white rounded-lg">
                      <div className="text-2xl mb-2">💧</div>
                      <h4 className="font-medium mb-1">Weekly Usage</h4>
                      <p className="text-sm text-gray-600">50-100 pts for meeting targets</p>
                    </div>
                    <div className="text-center p-4 bg-white rounded-lg">
                      <div className="text-2xl mb-2">🏆</div>
                      <h4 className="font-medium mb-1">Earn Badges</h4>
                      <p className="text-sm text-gray-600">200-1000 pts per badge</p>
                    </div>
                    <div className="text-center p-4 bg-white rounded-lg">
                      <div className="text-2xl mb-2">👥</div>
                      <h4 className="font-medium mb-1">Help Neighbors</h4>
                      <p className="text-sm text-gray-600">25-50 pts per referral</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}