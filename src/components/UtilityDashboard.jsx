import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Badge } from './ui/badge.jsx';
import { Button } from './ui/button.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs.jsx';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell 
} from 'recharts';
import { 
  TrendingUp, 
  MapPin, 
  Droplets, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Users,
  Database,
  Activity,
  Settings
} from 'lucide-react';

const demandForecastData = [
  { time: '00:00', actual: 180, predicted: 175, capacity: 250 },
  { time: '06:00', actual: 220, predicted: 215, capacity: 250 },
  { time: '12:00', actual: 280, predicted: 290, capacity: 250 },
  { time: '18:00', actual: 320, predicted: 315, capacity: 250 },
  { time: '24:00', actual: 200, predicted: 195, capacity: 250 },
];

const supplyData = [
  { source: 'Reservoir A', level: 85, capacity: 100, status: 'Normal' },
  { source: 'Reservoir B', level: 72, capacity: 100, status: 'Normal' },
  { source: 'Groundwater', level: 45, capacity: 100, status: 'Low' },
  { source: 'Treatment Plant', level: 92, capacity: 100, status: 'Normal' },
];

const leakReports = [
  { 
    id: 1, 
    location: 'Downtown Plaza', 
    severity: 'High', 
    status: 'In Progress',
    reportedBy: 'Sarah J.',
    timeAgo: '2 hours ago',
    estimatedLoss: '500 gal/day',
    priority: 1
  },
  { 
    id: 2, 
    location: 'Oak Street & 5th Ave', 
    severity: 'Medium', 
    status: 'Assigned',
    reportedBy: 'Mike C.',
    timeAgo: '4 hours ago',
    estimatedLoss: '200 gal/day',
    priority: 2
  },
  { 
    id: 3, 
    location: 'Park Avenue', 
    severity: 'Low', 
    status: 'Reported',
    reportedBy: 'Lisa D.',
    timeAgo: '6 hours ago',
    estimatedLoss: '50 gal/day',
    priority: 3
  },
  { 
    id: 4, 
    location: 'Main Street', 
    severity: 'Medium', 
    status: 'Resolved',
    reportedBy: 'John S.',
    timeAgo: '1 day ago',
    estimatedLoss: '0 gal/day',
    priority: 0
  },
];

const consumptionByDistrict = [
  { name: 'Downtown', value: 35, color: '#1e3a8a' },
  { name: 'Residential North', value: 28, color: '#22c55e' },
  { name: 'Industrial', value: 20, color: '#f59e0b' },
  { name: 'Residential South', value: 17, color: '#8b5cf6' },
];

const kpiData = [
  { title: 'Total Water Consumption', value: '1.2M', unit: 'gallons/day', trend: -5.2, icon: Droplets },
  { title: 'Active Leaks', value: '3', unit: 'reports', trend: -2, icon: AlertTriangle },
  { title: 'System Efficiency', value: '94.2', unit: '%', trend: 1.8, icon: Activity },
  { title: 'Citizens Engaged', value: '8.4K', unit: 'users', trend: 12.5, icon: Users },
];

export function UtilityDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Utility Management Dashboard</h1>
          <p className="text-lg text-gray-600">Monitor water systems, analyze demand, and manage resources</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiData.map((kpi, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-2xl font-bold">{kpi.value}</p>
                      <span className="text-sm text-gray-500">{kpi.unit}</span>
                    </div>
                    <div className={`flex items-center mt-1 text-sm ${kpi.trend > 0 ? 'text-secondary' : 'text-red-600'}`}>
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {kpi.trend > 0 ? '+' : ''}{kpi.trend}%
                    </div>
                  </div>
                  <kpi.icon className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="analytics" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="leaks">Leak Management</TabsTrigger>
            <TabsTrigger value="supply">Supply Management</TabsTrigger>
          </TabsList>

          <TabsContent value="analytics" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Demand Forecasting */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    AI Demand Forecasting
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={demandForecastData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="actual" stroke="#1e3a8a" strokeWidth={2} />
                      <Line type="monotone" dataKey="predicted" stroke="#22c55e" strokeWidth={2} strokeDasharray="5 5" />
                      <Line type="monotone" dataKey="capacity" stroke="#ef4444" strokeWidth={1} />
                    </LineChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center gap-4 mt-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-primary rounded"></div>
                      <span className="text-sm">Actual Demand</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-secondary border-2 border-secondary rounded"></div>
                      <span className="text-sm">AI Prediction</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded"></div>
                      <span className="text-sm">System Capacity</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Consumption by District */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5 text-primary" />
                    Consumption by District
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={consumptionByDistrict}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {consumptionByDistrict.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="leaks" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Active Leak Reports
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leakReports.map((leak) => (
                    <div key={leak.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start gap-3">
                          <MapPin className="h-5 w-5 text-primary mt-1" />
                          <div>
                            <h3 className="font-medium">{leak.location}</h3>
                            <p className="text-sm text-gray-600">Reported by {leak.reportedBy} • {leak.timeAgo}</p>
                            <p className="text-sm text-red-600 font-medium">Estimated loss: {leak.estimatedLoss}</p>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Badge 
                            variant={
                              leak.severity === 'High' ? 'destructive' : 
                              leak.severity === 'Medium' ? 'default' : 
                              'secondary'
                            }
                          >
                            {leak.severity} Priority
                          </Badge>
                          <Badge 
                            variant="outline"
                            className={
                              leak.status === 'Resolved' ? 'border-secondary text-secondary' :
                              leak.status === 'In Progress' ? 'border-orange-500 text-orange-500' :
                              ''
                            }
                          >
                            {leak.status === 'Resolved' && <CheckCircle className="h-3 w-3 mr-1" />}
                            {leak.status === 'In Progress' && <Clock className="h-3 w-3 mr-1" />}
                            {leak.status}
                          </Badge>
                        </div>
                      </div>
                      {leak.status !== 'Resolved' && (
                        <div className="flex gap-2 pt-3 border-t">
                          <Button size="sm" variant="outline">
                            Assign Team
                          </Button>
                          <Button size="sm" variant="outline">
                            Update Status
                          </Button>
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Leak Map Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>Interactive Leak Map</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Interactive map showing all leak locations</p>
                    <p className="text-sm text-gray-500">Color-coded by severity level</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="supply" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplets className="h-5 w-5 text-primary" />
                  Water Supply Sources
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {supplyData.map((source, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium">{source.source}</h3>
                        <Badge 
                          variant={source.status === 'Normal' ? 'secondary' : 'destructive'}
                        >
                          {source.status}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Current Level</span>
                          <span>{source.level}% of capacity</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div 
                            className={`h-3 rounded-full ${
                              source.level > 60 ? 'bg-secondary' : 
                              source.level > 30 ? 'bg-yellow-500' : 
                              'bg-red-500'
                            }`}
                            style={{ width: `${source.level}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Real-time Monitoring */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  Real-time System Monitoring
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-secondary/10 rounded-lg">
                    <h3 className="font-medium text-secondary">System Pressure</h3>
                    <p className="text-2xl font-bold">45.2</p>
                    <p className="text-sm text-gray-600">PSI</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-medium text-primary">Flow Rate</h3>
                    <p className="text-2xl font-bold">1,250</p>
                    <p className="text-sm text-gray-600">GPM</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <h3 className="font-medium text-green-700">Quality Index</h3>
                    <p className="text-2xl font-bold">98.5</p>
                    <p className="text-sm text-gray-600">%</p>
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