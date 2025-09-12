import { Button } from './ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Badge } from './ui/badge.jsx';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Droplets, MapPin, TrendingDown, Users, Award, Leaf } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback.jsx';
import { motion } from "framer-motion";

const waterData = [
  { month: 'Jan', consumption: 240, target: 220 },
  { month: 'Feb', consumption: 230, target: 220 },
  { month: 'Mar', consumption: 210, target: 220 },
  { month: 'Apr', consumption: 180, target: 220 },
  { month: 'May', consumption: 190, target: 220 },
  { month: 'Jun', consumption: 170, target: 220 },
];

const leakReports = [
  { id: 1, location: 'Downtown Plaza', severity: 'High', status: 'In Progress' },
  { id: 2, location: 'Oak Street', severity: 'Medium', status: 'Resolved' },
  { id: 3, location: 'Park Avenue', severity: 'Low', status: 'Reported' },
];

const citizenStories = [
  {
    name: 'Sarah Johnson',
    story: 'By installing rain water harvesting, I reduced my water bill by 40% and earned the Water Saver badge!',
    savings: '40%',
    badge: 'Water Saver',
  },
  {
    name: 'Mike Chen',
    story: 'The leak reporting system helped fix a major leak on my street within 24 hours.',
    savings: '30%',
    badge: 'Community Hero',
  },
  {
    name: 'Lisa Davis',
    story: 'Smart irrigation tips from the app helped me maintain my garden while using 50% less water.',
    savings: '50%',
    badge: 'Green Thumb',
  },
];

export function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-r from-blue-900/90 via-blue-800/80 to-blue-700/70 text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1728989164511-8c21cd7928d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGNpdHklMjB3YXRlciUyMG1hbmFnZW1lbnR8ZW58MXx8fHwxNzU3NDkwODg4fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Smart City Water Management"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold drop-shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Resource Management
        </motion.h1>

        <motion.p
          className="mt-6 text-lg md:text-2xl text-gray-200 font-light leading-relaxed"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          Empowering citizens and city managers with intelligent water
          management solutions for a sustainable future.
        </motion.p>

        <motion.div
          className="mt-10 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <Button
            size="lg"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 shadow-lg rounded-full px-8 py-4 text-lg"
          >
            <Droplets className="h-5 w-5" />
            Report a Leak
          </Button>
        </motion.div>
      </div>
    </section>

      {/* Interactive Water Dashboard */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">City Water Status at a Glance</h2>
          <p className="text-lg text-gray-600">Real-time insights into our city's water consumption and conservation efforts</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Water Consumption Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-secondary" />
                Water Consumption Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={waterData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="consumption" fill="#1e3a8a" />
                  <Bar dataKey="target" fill="#22c55e" />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-4 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-primary rounded"></div>
                  <span className="text-sm">Actual Consumption</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-secondary rounded"></div>
                  <span className="text-sm">Target</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Live Leak Map */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Live Leak Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leakReports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-primary" />
                      <div>
                        <p className="font-medium">{report.location}</p>
                        <p className="text-sm text-gray-600">Leak reported</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={report.severity === 'High' ? 'destructive' : report.severity === 'Medium' ? 'default' : 'secondary'}>
                        {report.severity}
                      </Badge>
                      <Badge variant="outline">
                        {report.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Citizen Stories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Citizen Success Stories</h2>
            <p className="text-lg text-gray-600">Real stories from our community members making a difference</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {citizenStories.map((story, index) => (
              <Card key={index} className="border-2 border-secondary/20 hover:border-secondary/40 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold">{story.name}</h3>
                    <Badge className="bg-secondary text-secondary-foreground">
                      <Award className="h-3 w-3 mr-1" />
                      {story.badge}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{story.story}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Leaf className="h-4 w-4 text-secondary" />
                      <span className="text-sm font-medium">Saved {story.savings}</span>
                    </div>
                    <Users className="h-4 w-4 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-secondary to-secondary/80 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the Water Conservation Movement</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Start tracking your water usage, report leaks, and earn rewards for helping create a more sustainable city.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="bg-white text-secondary border-white hover:bg-gray-100">
              Get Started as Citizen
            </Button>
            <Button size="lg" variant="outline" className="bg-white text-secondary border-white hover:bg-gray-100">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}