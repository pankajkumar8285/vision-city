import { Button } from './ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Badge } from './ui/badge.jsx';
import { Droplets, MapPin, TrendingDown, Users, Award, Leaf } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback.jsx';
import { motion } from "framer-motion";
import { BareillyChart } from './BareillyChart.jsx';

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
            {/* <Button
              size="lg"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 shadow-lg rounded-full px-8 py-4 text-lg"
            >
              <Droplets className="h-5 w-5" />
              Report a Leak
            </Button> */}
          </motion.div>
        </div>
      </section>

      {/* Resources Section */}
      <section className=" text-black py-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="flex items-center mb-8">
            <div className="bg-red-500 rounded-full p-3 mr-4">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <div className="w-0 h-0 border-l-3 border-l-red-500 border-t-2 border-t-transparent border-b-2 border-b-transparent ml-1"></div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold">RESOURCE</h2>
              <p className="text-gray-400 mt-1">Essential services for Bareilly residents</p>
            </div>
          </div>

          {/* Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            {/* Water Resource */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src="/assets/img2.jpeg"
                  alt="Water Resource"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-red-500 text-white px-3 py-1 rounded text-sm font-bold mb-2 w-fit">
                    RESOURCE
                  </div>
                  <h3 className="text-xl text-white font-bold mb-1">Water Resource</h3>
                  {/* <p className="text-gray-300 text-sm">Hindi</p> */}
                </div>
              </div>
            </div>

            {/* Electric Transport */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src="/assets/img2.jpeg"
                  alt="Image"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-red-500 text-white px-3 py-1 rounded text-sm font-bold mb-2 w-fit">
                    RESOURCE
                  </div>
                  <h3 className="text-xl text-white font-bold mb-1">Electrical </h3>
                  {/* <p className="text-gray-300 text-sm">Hindi</p> */}
                </div>
              </div>
            </div>

            {/* Healthcare Services */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src="/assets/img2.jpeg"
                  alt="image"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-red-500 text-white px-3 py-1 rounded text-sm font-bold mb-2 w-fit">
                    RESOURCE
                  </div>
                  <h3 className="text-xl text-white font-bold mb-1">Transport</h3>
                  {/* <p className="text-gray-300 text-sm">Hindi</p> */}
                </div>
              </div>
            </div>


            {/* Government Services */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src="/assets/img2.jpeg"
                  alt="image"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-red-500 text-white px-3 py-1 rounded text-sm font-bold mb-2 w-fit">
                    RESOURCE
                  </div>
                  <h3 className="text-xl text-white font-bold mb-1">Logistic</h3>
                  {/* <p className="text-gray-300 text-sm">Hindi</p> */}
                </div>
              </div>
            </div>
            <div className="group cursor-pointer">
              <div className=" overflow-hidden rounded-lg">
                <div className=" inset-0 from-black/80 to-transparent"></div>
                <div className="text-center">
                  <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 inline-flex items-center">
                    More Resources
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* More Resources Button */}

        </div>
      </section>

      <BareillyChart />
      

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-secondary to-secondary/80 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the Conservation Movement</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Start tracking your usage, report leaks, and earn rewards for helping create a more sustainable city.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="bg-white text-secondary border-white hover:bg-gray-100">
              <a href="/auth">Get Started as Citizen</a>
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