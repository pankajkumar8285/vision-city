import React, { useState } from "react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { Truck, Users, Clock, MapPin, AlertTriangle, Zap, Car, Bus, Navigation } from "lucide-react";

// Mock UI Components
const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-lg shadow-lg border ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ children, className = "" }) => (
  <div className={`p-6 pb-3 ${className}`}>
    {children}
  </div>
);

const CardTitle = ({ children, className = "" }) => (
  <h3 className={`text-xl font-bold text-gray-900 ${className}`}>
    {children}
  </h3>
);

const CardContent = ({ children, className = "" }) => (
  <div className={`p-6 pt-3 ${className}`}>
    {children}
  </div>
);

const Button = ({ children, variant = "primary", size = "md", className = "", ...props }) => {
  const baseClasses = "font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500",
    success: "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500",
    outline: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-blue-500"
  };
  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-2",
    lg: "px-6 py-3 text-lg"
  };

  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export  function TransportPortal() {
  const [selectedService, setSelectedService] = useState('driver-client');
  const [activeTab, setActiveTab] = useState('problems');

  // Traffic congestion data throughout the day
  const trafficData = [
    { time: "6 AM", congestion: 25, averageSpeed: 45 },
    { time: "7 AM", congestion: 60, averageSpeed: 25 },
    { time: "8 AM", congestion: 85, averageSpeed: 15 },
    { time: "9 AM", congestion: 90, averageSpeed: 12 },
    { time: "10 AM", congestion: 50, averageSpeed: 35 },
    { time: "11 AM", congestion: 40, averageSpeed: 40 },
    { time: "12 PM", congestion: 45, averageSpeed: 38 },
    { time: "1 PM", congestion: 55, averageSpeed: 30 },
    { time: "2 PM", congestion: 45, averageSpeed: 38 },
    { time: "3 PM", congestion: 50, averageSpeed: 35 },
    { time: "4 PM", congestion: 65, averageSpeed: 25 },
    { time: "5 PM", congestion: 85, averageSpeed: 15 },
    { time: "6 PM", congestion: 95, averageSpeed: 10 },
    { time: "7 PM", congestion: 80, averageSpeed: 18 },
    { time: "8 PM", congestion: 55, averageSpeed: 30 },
    { time: "9 PM", congestion: 35, averageSpeed: 42 },
    { time: "10 PM", congestion: 20, averageSpeed: 48 }
  ];

  // Transport problems data
  const problemsData = [
    { problem: "Traffic Jams", severity: 85, impact: "High", color: "#ef4444" },
    { problem: "Parking Shortage", severity: 70, impact: "Medium", color: "#f97316" },
    { problem: "Overcrowded Public Transport", severity: 75, impact: "High", color: "#eab308" },
    { problem: "Limited Accessibility", severity: 60, impact: "Medium", color: "#3b82f6" },
    { problem: "Air Pollution", severity: 80, impact: "Very High", color: "#8b5cf6" }
  ];

  // Transport mode usage
  const transportModeData = [
    { mode: "Private Cars", usage: 45, color: "#ef4444" },
    { mode: "Public Bus", usage: 25, color: "#3b82f6" },
    { mode: "Auto Rickshaw", usage: 15, color: "#f97316" },
    { mode: "Metro/Train", usage: 8, color: "#10b981" },
    { mode: "Walking/Cycling", usage: 7, color: "#8b5cf6" }
  ];

  // AI Traffic Management efficiency data
  const aiEfficiencyData = [
    { metric: "Travel Time", before: 45, after: 32, improvement: 29 },
    { metric: "Fuel Consumption", before: 8.5, after: 6.2, improvement: 27 },
    { metric: "Emissions (CO2)", before: 120, after: 78, improvement: 35 },
    { metric: "Traffic Stops", before: 15, after: 9, improvement: 40 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Smart Transport Portal</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Revolutionizing urban mobility through AI-powered solutions and smart logistics
          </p>
        </motion.div>

        {/* Service Selection Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Button
            variant={selectedService === 'driver-client' ? 'primary' : 'outline'}
            onClick={() => setSelectedService('driver-client')}
            className="flex items-center gap-2"
          >
            <Truck className="w-4 h-4" />
            Driver-Client Integration
          </Button>
          <Button
            variant={selectedService === 'problems' ? 'primary' : 'outline'}
            onClick={() => setSelectedService('problems')}
            className="flex items-center gap-2"
          >
            <AlertTriangle className="w-4 h-4" />
            Transport Problems
          </Button>
          <Button
            variant={selectedService === 'solutions' ? 'primary' : 'outline'}
            onClick={() => setSelectedService('solutions')}
            className="flex items-center gap-2"
          >
            <Zap className="w-4 h-4" />
            AI Solutions
          </Button>
        </div>

        {/* Driver-Client Integration Service */}
        {selectedService === 'driver-client' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="w-6 h-6 text-blue-600" />
                  Smart Logistics Matching
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">How It Works:</h4>
                    <ol className="text-sm text-blue-700 space-y-2">
                      <li>1. <strong>Driver registers</strong> available space in van/truck</li>
                      <li>2. <strong>Client posts</strong> luggage/cargo transport request</li>
                      <li>3. <strong>AI matches</strong> optimal route and timing</li>
                      <li>4. <strong>Real-time tracking</strong> and payment processing</li>
                    </ol>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 p-3 rounded">
                      <div className="text-2xl font-bold text-green-600">15-30%</div>
                      <div className="text-sm text-green-700">Cost Reduction</div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded">
                      <div className="text-2xl font-bold text-purple-600">40%</div>
                      <div className="text-sm text-purple-700">Space Utilization</div>
                    </div>
                  </div>

                  <Button className="w-full" variant="primary">
                    Register as Driver
                  </Button>
                  <Button className="w-full" variant="outline">
                    Book Cargo Transport
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Route Optimization Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={aiEfficiencyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="metric" fontSize={10} />
                      <YAxis />
                      <Tooltip 
                        formatter={(value, name) => [
                          `${value}${name.includes('Time') ? ' mins' : name.includes('Consumption') ? 'L' : name.includes('CO2') ? 'kg' : ''}`,
                          name
                        ]}
                      />
                      <Bar dataKey="before" fill="#ef4444" name="Before AI" />
                      <Bar dataKey="after" fill="#10b981" name="After AI" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-600">
                    Average improvement: <span className="font-bold text-green-600">33%</span> efficiency gain
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Transport Problems Analysis */}
        {selectedService === 'problems' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                  Major Transport Problems
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {problemsData.map((problem, index) => (
                    <div key={index} className="border-l-4 pl-4" style={{ borderLeftColor: problem.color }}>
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-semibold text-gray-800">{problem.problem}</h4>
                        <span className={`px-2 py-1 text-xs rounded ${
                          problem.impact === 'Very High' ? 'bg-red-100 text-red-700' :
                          problem.impact === 'High' ? 'bg-orange-100 text-orange-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {problem.impact}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full transition-all duration-500" 
                          style={{ 
                            width: `${problem.severity}%`, 
                            backgroundColor: problem.color 
                          }}
                        />
                      </div>
                      <p className="text-xs text-gray-600 mt-1">Severity: {problem.severity}%</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Daily Traffic Congestion Pattern</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trafficData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" fontSize={10} />
                      <YAxis />
                      <Tooltip 
                        formatter={(value, name) => [
                          `${value}${name === 'congestion' ? '%' : ' km/h'}`,
                          name === 'congestion' ? 'Congestion Level' : 'Average Speed'
                        ]}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="congestion" 
                        stroke="#ef4444" 
                        strokeWidth={3}
                        name="congestion"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="averageSpeed" 
                        stroke="#10b981" 
                        strokeWidth={3}
                        name="averageSpeed"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 flex justify-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <span className="text-sm">Congestion Level</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span className="text-sm">Average Speed</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Transport Mode Usage Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={transportModeData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="usage"
                          label={({ mode, usage }) => `${mode}: ${usage}%`}
                          labelLine={false}
                          fontSize={10}
                        >
                          {transportModeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-3">
                    {transportModeData.map((mode, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-4 h-4 rounded" 
                            style={{ backgroundColor: mode.color }}
                          />
                          <span className="font-medium">{mode.mode}</span>
                        </div>
                        <span className="text-lg font-bold" style={{ color: mode.color }}>
                          {mode.usage}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* AI Solutions Section */}
        {selectedService === 'solutions' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            {/* AI Traffic Management */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-6 h-6 text-yellow-500" />
                  AI-Assisted Traffic Light Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <h4 className="font-semibold mb-3">How It Works:</h4>
                    <div className="space-y-3 text-sm text-gray-700">
                      <div className="flex items-start gap-3 p-3 bg-blue-50 rounded">
                        <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">1</div>
                        <div>
                          <strong>Real-time Analysis:</strong> AI analyzes traffic flow using existing cameras and GPS data to predict congestion patterns.
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-green-50 rounded">
                        <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">2</div>
                        <div>
                          <strong>Smart Timing:</strong> Dynamic traffic light timing adjustments based on real-time traffic density and flow predictions.
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-purple-50 rounded">
                        <div className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs font-bold">3</div>
                        <div>
                          <strong>Dashboard Control:</strong> City traffic managers get a real-time dashboard to monitor and override AI suggestions when needed.
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-lg text-center">
                      <div className="text-3xl font-bold text-green-600">35%</div>
                      <div className="text-sm text-gray-700">Reduction in Wait Time</div>
                    </div>
                    <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-4 rounded-lg text-center">
                      <div className="text-3xl font-bold text-blue-600">28%</div>
                      <div className="text-sm text-gray-700">Fuel Savings</div>
                    </div>
                    <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-4 rounded-lg text-center">
                      <div className="text-3xl font-bold text-purple-600">42%</div>
                      <div className="text-sm text-gray-700">Emission Reduction</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Digital Mobility Hub */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Navigation className="w-6 h-6 text-blue-500" />
                  Digital Mobility Hub & Journey Planner
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold mb-4">Smart Journey Planning Features:</h4>
                    <div className="space-y-3">
                      <div className="border-l-4 border-blue-500 pl-4">
                        <h5 className="font-medium text-blue-700">Multi-Modal Integration</h5>
                        <p className="text-sm text-gray-600">Combines buses, metro, ride-sharing, bikes, and walking routes</p>
                      </div>
                      <div className="border-l-4 border-green-500 pl-4">
                        <h5 className="font-medium text-green-700">Real-time Optimization</h5>
                        <p className="text-sm text-gray-600">Live traffic, weather, and transport delays considered</p>
                      </div>
                      <div className="border-l-4 border-purple-500 pl-4">
                        <h5 className="font-medium text-purple-700">Personal Preferences</h5>
                        <p className="text-sm text-gray-600">Fastest, cheapest, eco-friendly, or accessibility-focused routes</p>
                      </div>
                      <div className="border-l-4 border-orange-500 pl-4">
                        <h5 className="font-medium text-orange-700">Cost Comparison</h5>
                        <p className="text-sm text-gray-600">Real-time pricing from all transport options</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-semibold mb-4">Example Journey Options:</h4>
                    <div className="space-y-3">
                      <div className="bg-white p-4 rounded border-l-4 border-green-500">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium text-green-700">🚇 Metro + Walk</span>
                          <span className="text-sm font-bold text-green-600">₹30</span>
                        </div>
                        <div className="text-sm text-gray-600">20 mins • Eco-friendly • 5 min walk</div>
                      </div>
                      <div className="bg-white p-4 rounded border-l-4 border-blue-500">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium text-blue-700">🚗 Ride-Share</span>
                          <span className="text-sm font-bold text-blue-600">₹85</span>
                        </div>
                        <div className="text-sm text-gray-600">15 mins • Comfortable • Door to door</div>
                      </div>
                      <div className="bg-white p-4 rounded border-l-4 border-orange-500">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium text-orange-700">🚌 Public Bus</span>
                          <span className="text-sm font-bold text-orange-600">₹12</span>
                        </div>
                        <div className="text-sm text-gray-600">35 mins • Budget-friendly • 8 min walk</div>
                      </div>
                    </div>
                    <Button className="w-full mt-4" variant="primary">
                      Plan My Journey
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Quick Stats Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12"
        >
          <Card>
            <CardContent className="p-6 text-center">
              <Car className="w-8 h-8 text-red-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-red-600">2.3M</div>
              <div className="text-sm text-gray-600">Vehicles in City</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-600">450K</div>
              <div className="text-sm text-gray-600">Daily Commuters</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-yellow-600">47min</div>
              <div className="text-sm text-gray-600">Average Commute</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Bus className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-600">1,200</div>
              <div className="text-sm text-gray-600">Public Buses</div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}