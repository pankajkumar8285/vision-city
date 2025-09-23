import { useState } from 'react';
import { Button } from './ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Badge } from './ui/badge.jsx';
import { Input } from './ui/input.jsx';
import { Label } from './ui/label.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs.jsx';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { 
  Car, 
  MapPin, 
  Navigation,
  Clock, 
  Users, 
  Star,
  MessageSquare,
  Phone,
  Route,
  AlertTriangle,
  TrendingUp,
  Zap,
  Package,
  User,
  Shield,
  Truck,
  Box,
  Weight,
  Calendar
} from 'lucide-react';
import { motion } from "framer-motion";

// Sample data for ride sharing
const availableRides = [
  {
    id: 1,
    driver: 'Rajesh Kumar',
    vehicle: 'Maruti Suzuki Eeco',
    rating: 4.8,
    route: 'Civil Lines → Railway Station',
    departure: '09:30 AM',
    seats: 3,
    fare: '₹80',
    distance: '12 km',
    eta: '25 mins',
    type: 'ride'
  },
  {
    id: 2,
    driver: 'Amit Singh',
    vehicle: 'Tata Ace',
    rating: 4.6,
    route: 'Bareilly Cantt → City Center',
    departure: '10:15 AM',
    seats: 2,
    fare: '₹60',
    distance: '8 km',
    eta: '18 mins',
    type: 'ride'
  }
];

// Sample data for luggage sharing
const availableLuggage = [
  {
    id: 1,
    driver: 'Suresh Verma',
    vehicle: 'Mahindra Bolero Pickup',
    rating: 4.7,
    route: 'Subhash Nagar → Medical College',
    departure: '11:00 AM',
    capacity: '500 kg',
    availableSpace: '300 kg',
    fare: '₹12/kg',
    distance: '15 km',
    eta: '30 mins',
    type: 'luggage',
    restrictions: 'No fragile items'
  },
  {
    id: 2,
    driver: 'Priya Sharma',
    vehicle: 'Tata 407',
    rating: 4.9,
    route: 'Railway Station → Industrial Area',
    departure: '02:30 PM',
    capacity: '1000 kg',
    availableSpace: '600 kg',
    fare: '₹8/kg',
    distance: '22 km',
    eta: '45 mins',
    type: 'luggage',
    restrictions: 'All items accepted'
  },
  {
    id: 3,
    driver: 'Vikram Singh',
    vehicle: 'Ashok Leyland Dost',
    rating: 4.5,
    route: 'City Center → Pilibhit Road',
    departure: '04:00 PM',
    capacity: '750 kg',
    availableSpace: '450 kg',
    fare: '₹10/kg',
    distance: '18 km',
    eta: '35 mins',
    type: 'luggage',
    restrictions: 'No liquids or chemicals'
  }
];

// Traffic data
const trafficData = [
  { time: '06:00', congestion: 20, avgSpeed: 45 },
  { time: '07:00', congestion: 45, avgSpeed: 30 },
  { time: '08:00', congestion: 80, avgSpeed: 15 },
  { time: '09:00', congestion: 90, avgSpeed: 12 },
  { time: '10:00', congestion: 60, avgSpeed: 25 },
  { time: '11:00', congestion: 40, avgSpeed: 35 },
  { time: '12:00', congestion: 35, avgSpeed: 40 }
];

// Live traffic alerts
const trafficAlerts = [
  {
    id: 1,
    location: 'Pilibhit Road',
    type: 'Heavy Traffic',
    severity: 'High',
    description: 'Traffic jam due to road construction',
    eta: '+15 mins delay',
    alternative: 'Use Rampur Road'
  },
  {
    id: 2,
    location: 'Civil Lines Crossing',
    type: 'Accident',
    severity: 'Medium',
    description: 'Minor accident reported',
    eta: '+8 mins delay',
    alternative: 'Take Station Road'
  }
];

export function CitizenTransport() {
  const [selectedTab, setSelectedTab] = useState('rideshare');
  const [selectedService, setSelectedService] = useState(null);
  const [bookingStep, setBookingStep] = useState('search');
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [luggageWeight, setLuggageWeight] = useState('');
  const [luggageType, setLuggageType] = useState('');

  const handleBookService = (service) => {
    setSelectedService(service);
    setBookingStep('booking');
  };

  const confirmBooking = () => {
    setBookingStep('confirmed');
    setTimeout(() => {
      setBookingStep('tracking');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Smart Transport Portal</h1>
          <p className="text-lg text-gray-600">Book rides, ship luggage, and navigate traffic smartly</p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="rideshare">Ride Sharing</TabsTrigger>
            <TabsTrigger value="luggage">Luggage Sharing</TabsTrigger>
            <TabsTrigger value="traffic">Traffic Management</TabsTrigger>
          </TabsList>

          {/* Ride Sharing Tab */}
          <TabsContent value="rideshare" className="space-y-6">
            
            {bookingStep === 'search' && (
              <>
                {/* Search Section */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Car className="h-5 w-5 text-blue-500" />
                      Find Your Ride
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <Label htmlFor="pickup"></Label>
                        <Input
                          id="pickup"
                          placeholder="Enter pickup location"
                          value={pickup}
                          onChange={(e) => setPickup(e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="destination">Destination</Label>
                        <Input
                          id="destination"
                          placeholder="Enter destination"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                        />
                      </div>
                    </div>
                    <Button className="w-full bg-blue-500 hover:bg-blue-600">
                      <Navigation className="h-4 w-4 mr-2" />
                      Search Available Rides
                    </Button>
                  </CardContent>
                </Card>

                {/* Available Rides */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Car className="h-5 w-5 text-green-500" />
                      Available Rides
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {availableRides.map((ride) => (
                        <motion.div
                          key={ride.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                        >
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                            {/* Driver Info */}
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                <User className="h-6 w-6 text-blue-600" />
                              </div>
                              <div>
                                <h3 className="font-medium">{ride.driver}</h3>
                                <p className="text-sm text-gray-600">{ride.vehicle}</p>
                                <div className="flex items-center gap-1">
                                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                  <span className="text-sm">{ride.rating}</span>
                                </div>
                              </div>
                            </div>

                            {/* Ride Details */}
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-gray-500" />
                                <span className="text-sm">{ride.route}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-gray-500" />
                                <span className="text-sm">Departure: {ride.departure}</span>
                              </div>
                              <Badge variant="outline">
                                <Users className="h-3 w-3 mr-1" />
                                {ride.seats} seats available
                              </Badge>
                            </div>

                            {/* Booking Info */}
                            <div className="flex flex-col justify-between">
                              <div className="text-center mb-3">
                                <div className="text-2xl font-bold text-green-600">{ride.fare}</div>
                                <div className="text-sm text-gray-600">{ride.distance} • {ride.eta}</div>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm" className="flex-1">
                                  <MessageSquare className="h-4 w-4 mr-1" />
                                  Chat
                                </Button>
                                <Button 
                                  size="sm" 
                                  className="flex-1 bg-green-500 hover:bg-green-600"
                                  onClick={() => handleBookService(ride)}
                                >
                                  Book Ride
                                </Button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>

          {/* Luggage Sharing Tab */}
          <TabsContent value="luggage" className="space-y-6">
            
            {bookingStep === 'search' && (
              <>
                {/* Luggage Search Section */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="h-5 w-5 text-orange-500" />
                      Ship Your Luggage
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div>
                        <Label htmlFor="pickup-luggage"></Label>
                        <Input
                          id="pickup-luggage"
                          placeholder="Pickup address"
                          value={pickup}
                          onChange={(e) => setPickup(e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="destination-luggage">Destination</Label>
                        <Input
                          id="destination-luggage"
                          placeholder="Delivery address"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="weight"></Label>
                        <Input
                          id="weight"
                          placeholder="Approximate weight"
                          value={luggageWeight}
                          onChange={(e) => setLuggageWeight(e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="luggage-type"></Label>
                        <select 
                          id="luggage-type"
                          className="w-full p-2 border border-gray-300 rounded-md"
                          value={luggageType}
                          onChange={(e) => setLuggageType(e.target.value)}
                        >
                          <option value="">Select type</option>
                          <option value="furniture">Furniture</option>
                          <option value="electronics">Electronics</option>
                          <option value="documents">Documents</option>
                          <option value="clothing">Clothing</option>
                          <option value="others">Others</option>
                        </select>
                      </div>
                    </div>
                    <Button className="w-full bg-orange-500 hover:bg-orange-600">
                      <Truck className="h-4 w-4 mr-2" />
                      Find Luggage Transport
                    </Button>
                  </CardContent>
                </Card>

                {/* Available Luggage Services */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Truck className="h-5 w-5 text-orange-500" />
                      Available Luggage Services
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {availableLuggage.map((service) => (
                        <motion.div
                          key={service.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                        >
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                            {/* Driver Info */}
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                                <Truck className="h-6 w-6 text-orange-600" />
                              </div>
                              <div>
                                <h3 className="font-medium">{service.driver}</h3>
                                <p className="text-sm text-gray-600">{service.vehicle}</p>
                                <div className="flex items-center gap-1">
                                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                  <span className="text-sm">{service.rating}</span>
                                </div>
                              </div>
                            </div>

                            {/* Service Details */}
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-gray-500" />
                                <span className="text-sm">{service.route}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-gray-500" />
                                <span className="text-sm">Departure: {service.departure}</span>
                              </div>
                              <div className="flex items-center gap-4">
                                <Badge variant="outline">
                                  <Weight className="h-3 w-3 mr-1" />
                                  {service.availableSpace} available
                                </Badge>
                                <Badge variant="outline">
                                  <Box className="h-3 w-3 mr-1" />
                                  {service.capacity} total
                                </Badge>
                              </div>
                              <p className="text-xs text-gray-600">{service.restrictions}</p>
                            </div>

                            {/* Booking Info */}
                            <div className="flex flex-col justify-between">
                              <div className="text-center mb-3">
                                <div className="text-2xl font-bold text-orange-600">{service.fare}</div>
                                <div className="text-sm text-gray-600">{service.distance} • {service.eta}</div>
                                {luggageWeight && (
                                  <div className="text-sm text-green-600 mt-1">
                                    Est: ₹{(parseFloat(luggageWeight) * parseFloat(service.fare.replace('₹', '').replace('/kg', ''))).toFixed(0)}
                                  </div>
                                )}
                              </div>
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm" className="flex-1">
                                  <MessageSquare className="h-4 w-4 mr-1" />
                                  Contact
                                </Button>
                                <Button 
                                  size="sm" 
                                  className="flex-1 bg-orange-500 hover:bg-orange-600"
                                  onClick={() => handleBookService(service)}
                                >
                                  Book Now
                                </Button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>

          {/* Traffic Management Tab */}
          <TabsContent value="traffic" className="space-y-6">
            
            {/* Real-time Traffic Status */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100">Average Speed</p>
                      <p className="text-3xl font-bold">25 km/h</p>
                      <p className="text-green-100 text-sm">City-wide</p>
                    </div>
                    <Zap className="h-12 w-12 text-green-100" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100">Traffic Level</p>
                      <p className="text-3xl font-bold">Medium</p>
                      <p className="text-orange-100 text-sm">60% congestion</p>
                    </div>
                    <Route className="h-12 w-12 text-orange-100" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-red-100">Active Alerts</p>
                      <p className="text-3xl font-bold">2</p>
                      <p className="text-red-100 text-sm">Traffic incidents</p>
                    </div>
                    <AlertTriangle className="h-12 w-12 text-red-100" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Traffic Analytics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-500" />
                  Live Traffic Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trafficData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="congestion" fill="#ef4444" />
                    <Line yAxisId="right" type="monotone" dataKey="avgSpeed" stroke="#10b981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-6 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span>Congestion (%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span>Average Speed (km/h)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Traffic Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  Live Traffic Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trafficAlerts.map((alert) => (
                    <div key={alert.id} className="border rounded-lg p-4 hover:shadow-sm transition-shadow">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-gray-500" />
                          <h3 className="font-medium">{alert.location}</h3>
                        </div>
                        <Badge variant={alert.severity === 'High' ? 'destructive' : alert.severity === 'Medium' ? 'default' : 'secondary'}>
                          {alert.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{alert.description}</p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-red-600 font-medium">{alert.eta}</span>
                        <span className="text-blue-600">Alternative: {alert.alternative}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Shared booking confirmation and tracking */}
          {bookingStep === 'booking' && selectedService && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {selectedService.type === 'luggage' ? 
                    <Package className="h-5 w-5 text-orange-500" /> : 
                    <Car className="h-5 w-5 text-blue-500" />
                  }
                  Confirm Your {selectedService.type === 'luggage' ? 'Luggage Booking' : 'Ride Booking'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-medium mb-2">Service Details</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div><strong>Driver:</strong> {selectedService.driver}</div>
                      <div><strong>Vehicle:</strong> {selectedService.vehicle}</div>
                      <div><strong>Route:</strong> {selectedService.route}</div>
                      <div><strong>Departure:</strong> {selectedService.departure}</div>
                      <div><strong>Fare:</strong> {selectedService.fare}</div>
                      <div><strong>Distance:</strong> {selectedService.distance}</div>
                      {selectedService.type === 'luggage' && (
                        <>
                          <div><strong>Available Space:</strong> {selectedService.availableSpace}</div>
                          <div><strong>Restrictions:</strong> {selectedService.restrictions}</div>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <Button variant="outline" onClick={() => setBookingStep('search')}>
                      Back to Search
                    </Button>
                    <Button className="flex-1 bg-green-500 hover:bg-green-600" onClick={confirmBooking}>
                      Confirm Booking
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {bookingStep === 'confirmed' && (
            <Card className="mt-6 bg-green-50 border-green-200">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-green-700 mb-2">Booking Confirmed!</h3>
                <p className="text-green-600">Your {selectedService?.type === 'luggage' ? 'luggage shipment' : 'ride'} has been booked successfully. The driver will contact you shortly.</p>
              </CardContent>
            </Card>
          )}

          {bookingStep === 'tracking' && selectedService && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Navigation className="h-5 w-5 text-blue-500" />
                  Track Your {selectedService.type === 'luggage' ? 'Luggage' : 'Ride'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium">Driver En Route</h3>
                      <Badge className="bg-blue-500">ETA: 5 mins</Badge>
                    </div>
                    <p className="text-sm text-gray-600">
                      {selectedService.driver} is {selectedService.type === 'luggage' ? 'coming to collect your luggage' : 'coming to pick you up'} in {selectedService.vehicle}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      <Phone className="h-4 w-4 mr-2" />
                      Call Driver
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

        </Tabs>
      </div>
    </div>
  );
}