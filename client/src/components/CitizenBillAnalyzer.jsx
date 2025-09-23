import { useState } from 'react';
import { Button } from './ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Badge } from './ui/badge.jsx';
import { Progress } from './ui/progress.jsx';
import { Input } from './ui/input.jsx';
import { Label } from './ui/label.jsx';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { 
  Upload, 
  Zap, 
  TrendingDown, 
  Lightbulb, 
  DollarSign, 
  CheckCircle,
  AlertTriangle,
  FileText,
  Camera,
  Bot,
  Target,
  Leaf
} from 'lucide-react';
import { motion } from "framer-motion";

const monthlyUsageData = [
  { month: 'Jan', usage: 450, cost: 2250 },
  { month: 'Feb', usage: 380, cost: 1900 },
  { month: 'Mar', usage: 520, cost: 2600 },
  { month: 'Apr', usage: 680, cost: 3400 },
  { month: 'May', usage: 750, cost: 3750 },
  { month: 'Jun', usage: 820, cost: 4100 },
];

const aiSuggestions = [
  {
    category: 'Air Conditioning',
    currentUsage: '45%',
    suggestion: 'Set AC temperature to 24°C instead of 20°C',
    potentialSavings: '₹800-1200',
    difficulty: 'Easy',
    impact: 'High'
  },
  {
    category: 'Water Heating',
    currentUsage: '25%',
    suggestion: 'Install solar water heater or reduce geyser usage',
    potentialSavings: '₹500-800',
    difficulty: 'Medium',
    impact: 'High'
  },
  {
    category: 'Lighting',
    currentUsage: '15%',
    suggestion: 'Replace all bulbs with LED lights',
    potentialSavings: '₹300-500',
    difficulty: 'Easy',
    impact: 'Medium'
  },
  {
    category: 'Refrigerator',
    currentUsage: '15%',
    suggestion: 'Clean coils and maintain optimal temperature',
    potentialSavings: '₹200-400',
    difficulty: 'Easy',
    impact: 'Low'
  }
];

const energyBreakdown = [
  { appliance: 'AC', percentage: 45, color: '#ef4444' },
  { appliance: 'Water Heater', percentage: 25, color: '#f97316' },
  { appliance: 'Lighting', percentage: 15, color: '#eab308' },
  { appliance: 'Refrigerator', percentage: 15, color: '#22c55e' }
];

const savingsTips = [
  { tip: 'Use ceiling fans along with AC', savings: 'Up to 40%' },
  { tip: 'Unplug devices when not in use', savings: 'Up to 10%' },
  { tip: 'Use natural light during day', savings: 'Up to 15%' },
  { tip: 'Regular AC filter cleaning', savings: 'Up to 20%' }
];

export function CitizenBillAnalyzer() {
  const [uploadedBill, setUploadedBill] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const handleFileUpload = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedBill(file);
      setAnalyzing(true);
      // Simulate AI analysis
      setTimeout(() => {
        setAnalyzing(false);
        setAnalysisComplete(true);
      }, 3000);
    }
  };

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalysisComplete(true);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">AI Bill Analyzer</h1>
          <p className="text-lg text-gray-600">Upload your electricity bill and get personalized energy saving recommendations</p>
        </div>

        {/* Upload Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-blue-500" />
              Upload Your Electricity Bill
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Input
                  id="bill-upload"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <div className="space-y-4">
                  <div className="flex justify-center">
                    {uploadedBill ? (
                      <FileText className="h-16 w-16 text-green-500" />
                    ) : (
                      <Camera className="h-16 w-16 text-gray-400" />
                    )}
                  </div>
                  {uploadedBill ? (
                    <div>
                      <p className="text-lg font-medium text-green-600">Bill Uploaded Successfully!</p>
                      <p className="text-sm text-gray-600">{uploadedBill.name}</p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-lg font-medium">Upload your electricity bill</p>
                      <p className="text-sm text-gray-600">Supports JPG, PNG, PDF files</p>
                    </div>
                  )}
                  <Button
                    onClick={() => document.getElementById('bill-upload')?.click()}
                    className="bg-blue-500 hover:bg-blue-600"
                  >
                    {uploadedBill ? 'Change Bill' : 'Choose File'}
                  </Button>
                </div>
              </div>

              {uploadedBill && !analyzing && !analysisComplete && (
                <div className="text-center">
                  <Button onClick={handleAnalyze} size="lg" className="bg-green-500 hover:bg-green-600">
                    <Bot className="h-5 w-5 mr-2" />
                    Analyze with AI
                  </Button>
                </div>
              )}

              {analyzing && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center space-y-4"
                >
                  <div className="flex justify-center">
                    <Bot className="h-12 w-12 text-blue-500 animate-pulse" />
                  </div>
                  <p className="text-lg font-medium">AI is analyzing your bill...</p>
                  <Progress value={75} className="w-full max-w-md mx-auto" />
                  <p className="text-sm text-gray-600">Processing consumption patterns and generating recommendations</p>
                </motion.div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Analysis Results */}
        {analysisComplete && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Bill Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100">Current Bill Amount</p>
                      <p className="text-3xl font-bold">₹4,100</p>
                      <p className="text-blue-100 text-sm">820 kWh usage</p>
                    </div>
                    <Zap className="h-12 w-12 text-blue-100" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100">Potential Savings</p>
                      <p className="text-3xl font-bold">₹1,800</p>
                      <p className="text-green-100 text-sm">Up to 44% reduction</p>
                    </div>
                    <DollarSign className="h-12 w-12 text-green-100" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100">Energy Grade</p>
                      <p className="text-3xl font-bold">C+</p>
                      <p className="text-orange-100 text-sm">Can improve to A</p>
                    </div>
                    <Target className="h-12 w-12 text-orange-100" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Usage Trend */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingDown className="h-5 w-5 text-blue-500" />
                  Your Energy Usage Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyUsageData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="usage" fill="#3b82f6" />
                    <Line yAxisId="right" type="monotone" dataKey="cost" stroke="#ef4444" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-6 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span>Usage (kWh)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span>Cost (₹)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-green-500" />
                  AI-Powered Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {aiSuggestions.map((suggestion, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-medium">{suggestion.category}</h3>
                        <Badge variant={suggestion.impact === 'High' ? 'destructive' : suggestion.impact === 'Medium' ? 'default' : 'secondary'}>
                          {suggestion.impact} Impact
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{suggestion.suggestion}</p>
                      <div className="flex justify-between items-center">
                        <div className="space-y-1">
                          <p className="text-sm"><strong>Current Usage:</strong> {suggestion.currentUsage}</p>
                          <p className="text-sm"><strong>Potential Savings:</strong> {suggestion.potentialSavings}</p>
                        </div>
                        <Badge variant="outline">{suggestion.difficulty}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Energy Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-500" />
                    Energy Consumption Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {energyBreakdown.map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{item.appliance}</span>
                          <span className="text-sm text-gray-600">{item.percentage}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="h-2 rounded-full transition-all duration-500"
                            style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-yellow-500" />
                    Quick Savings Tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {savingsTips.map((tip, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{tip.tip}</p>
                          <p className="text-sm text-green-600">Save {tip.savings}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Action Plan */}
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-green-600" />
                  Your Personalized Action Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-2">Week 1</div>
                    <p className="text-sm">Replace all bulbs with LED lights</p>
                    <Badge className="mt-2 bg-green-500">Easy Start</Badge>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-2">Week 2-3</div>
                    <p className="text-sm">Adjust AC temperature to 24°C</p>
                    <Badge className="mt-2 bg-blue-500">High Impact</Badge>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-purple-600 mb-2">Month 2</div>
                    <p className="text-sm">Consider solar water heater</p>
                    <Badge className="mt-2 bg-purple-500">Long Term</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </section>
    </div>
  );
}