import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Button } from './ui/button.jsx';
import { Badge } from './ui/badge.jsx';
import { Input } from './ui/input.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs.jsx';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from './ui/table.jsx';
import { 
  Truck, 
  Package, 
  MapPin, 
  Clock, 
  Filter, 
  Search,
  Route,
  Calendar,
  User,
  CheckCircle,
  AlertCircle,
  XCircle
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback.jsx';

const deliveryOrders = [
  {
    id: 'ORD-001',
    customer: 'Downtown Market',
    address: '123 Main St, Downtown',
    items: 15,
    status: 'In Transit',
    driver: 'John Smith',
    estimatedDelivery: '2:30 PM',
    priority: 'High',
    type: 'Delivery'
  },
  {
    id: 'ORD-002',
    customer: 'Tech Solutions Inc',
    address: '456 Oak Ave, Business District',
    items: 8,
    status: 'Pending',
    driver: 'Unassigned',
    estimatedDelivery: '4:00 PM',
    priority: 'Medium',
    type: 'Delivery'
  },
  {
    id: 'RET-001',
    customer: 'Green Cafe',
    address: '789 Park St, Central',
    items: 3,
    status: 'Scheduled',
    driver: 'Sarah Johnson',
    estimatedDelivery: '1:45 PM',
    priority: 'Low',
    type: 'Return'
  },
  {
    id: 'ORD-003',
    customer: 'Office Complex',
    address: '321 Business Blvd, North',
    items: 22,
    status: 'Delivered',
    driver: 'Mike Wilson',
    estimatedDelivery: 'Completed',
    priority: 'Medium',
    type: 'Delivery'
  },
  {
    id: 'ORD-004',
    customer: 'City Library',
    address: '555 Knowledge Ave, South',
    items: 6,
    status: 'Failed',
    driver: 'Lisa Brown',
    estimatedDelivery: 'Rescheduled',
    priority: 'High',
    type: 'Delivery'
  }
];

const routeOptimizationData = {
  totalDistance: '47.3 km',
  estimatedTime: '2h 15m',
  fuelSavings: '18%',
  co2Reduction: '12.4 kg',
  deliveries: 8,
  efficiency: '94%'
};

const drivers = [
  { id: 1, name: 'John Smith', status: 'Active', currentLocation: 'Downtown', deliveries: 3 },
  { id: 2, name: 'Sarah Johnson', status: 'Active', currentLocation: 'Central Park', deliveries: 2 },
  { id: 3, name: 'Mike Wilson', status: 'Break', currentLocation: 'North District', deliveries: 4 },
  { id: 4, name: 'Lisa Brown', status: 'Active', currentLocation: 'Business District', deliveries: 1 },
];

export function LogisticsPortal() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  const filteredOrders = deliveryOrders.filter(order => {
    const matchesSearch = order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    const matchesType = typeFilter === 'All' || order.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return <Badge className="bg-secondary text-secondary-foreground"><CheckCircle className="h-3 w-3 mr-1" />Delivered</Badge>;
      case 'In Transit':
        return <Badge variant="default"><Truck className="h-3 w-3 mr-1" />In Transit</Badge>;
      case 'Pending':
        return <Badge variant="outline"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
      case 'Scheduled':
        return <Badge variant="secondary"><Calendar className="h-3 w-3 mr-1" />Scheduled</Badge>;
      case 'Failed':
        return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1" />Failed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'High':
        return <Badge variant="destructive">High</Badge>;
      case 'Medium':
        return <Badge variant="default">Medium</Badge>;
      case 'Low':
        return <Badge variant="secondary">Low</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Logistics Management Portal</h1>
          <p className="text-lg text-gray-600">Optimize routes, manage deliveries, and track performance</p>
        </div>

        <Tabs defaultValue="orders" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="orders">Order Management</TabsTrigger>
            <TabsTrigger value="routes">Route Optimization</TabsTrigger>
            <TabsTrigger value="drivers">Driver Management</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-6">
            {/* Filters and Search */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="Search by customer or order ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="All">All Status</option>
                      <option value="Pending">Pending</option>
                      <option value="In Transit">In Transit</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Failed">Failed</option>
                    </select>
                    <select
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="All">All Types</option>
                      <option value="Delivery">Delivery</option>
                      <option value="Return">Return</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Orders Table */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Delivery Orders ({filteredOrders.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Address</TableHead>
                        <TableHead>Items</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Driver</TableHead>
                        <TableHead>Delivery Time</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredOrders.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium">{order.id}</TableCell>
                          <TableCell>{order.customer}</TableCell>
                          <TableCell className="max-w-xs truncate">{order.address}</TableCell>
                          <TableCell>{order.items}</TableCell>
                          <TableCell>{getStatusBadge(order.status)}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4 text-gray-400" />
                              {order.driver}
                            </div>
                          </TableCell>
                          <TableCell>{order.estimatedDelivery}</TableCell>
                          <TableCell>{getPriorityBadge(order.priority)}</TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button size="sm" variant="outline">Edit</Button>
                              <Button size="sm" variant="outline">Track</Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="routes" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Route Statistics */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Route className="h-5 w-5 text-primary" />
                    Today's Route Optimization
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-primary/10 rounded-lg">
                      <h3 className="font-medium text-primary">Total Distance</h3>
                      <p className="text-2xl font-bold">{routeOptimizationData.totalDistance}</p>
                    </div>
                    <div className="text-center p-4 bg-secondary/10 rounded-lg">
                      <h3 className="font-medium text-secondary">Est. Time</h3>
                      <p className="text-2xl font-bold">{routeOptimizationData.estimatedTime}</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <h3 className="font-medium text-green-700">Fuel Savings</h3>
                      <p className="text-2xl font-bold">{routeOptimizationData.fuelSavings}</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <h3 className="font-medium text-blue-700">CO₂ Reduction</h3>
                      <p className="text-2xl font-bold">{routeOptimizationData.co2Reduction}</p>
                    </div>
                  </div>
                  <div className="mt-6 space-y-2">
                    <div className="flex justify-between">
                      <span>Route Efficiency</span>
                      <span className="font-medium">{routeOptimizationData.efficiency}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-secondary h-2 rounded-full" 
                        style={{ width: routeOptimizationData.efficiency }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Route Map */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Optimized Route Map
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative h-64 bg-gray-100 rounded-lg overflow-hidden">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1753535865713-02e0d579b7ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx1cmJhbiUyMGxvZ2lzdGljcyUyMGRlbGl2ZXJ5fGVufDF8fHx8MTc1NzQ5MDg5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Route optimization map"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="text-center text-white">
                        <MapPin className="h-12 w-12 mx-auto mb-2" />
                        <p className="font-medium">Interactive Route Map</p>
                        <p className="text-sm">Showing optimized delivery paths</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-between text-sm">
                    <span>📍 8 delivery stops</span>
                    <span>🚛 3 vehicles assigned</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Route Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Route Management Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  <Button className="flex items-center gap-2">
                    <Route className="h-4 w-4" />
                    Optimize New Route
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Add Delivery Stop
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Truck className="h-4 w-4" />
                    Assign Vehicles
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Traffic Alerts
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="drivers" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Driver Status & Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {drivers.map((driver) => (
                    <div key={driver.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium">{driver.name}</h3>
                        <Badge 
                          variant={driver.status === 'Active' ? 'secondary' : 'outline'}
                        >
                          {driver.status}
                        </Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3 w-3 text-gray-400" />
                          <span className="text-gray-600">{driver.currentLocation}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Package className="h-3 w-3 text-gray-400" />
                          <span className="text-gray-600">{driver.deliveries} deliveries</span>
                        </div>
                      </div>
                      <div className="mt-3 flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          Contact
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          Track
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Driver Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Driver Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Driver</TableHead>
                        <TableHead>Deliveries Today</TableHead>
                        <TableHead>On-Time Rate</TableHead>
                        <TableHead>Customer Rating</TableHead>
                        <TableHead>Fuel Efficiency</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {drivers.map((driver) => (
                        <TableRow key={driver.id}>
                          <TableCell className="font-medium">{driver.name}</TableCell>
                          <TableCell>{driver.deliveries}</TableCell>
                          <TableCell>95%</TableCell>
                          <TableCell>4.8/5</TableCell>
                          <TableCell>8.2 MPG</TableCell>
                          <TableCell>
                            <Badge 
                              variant={driver.status === 'Active' ? 'secondary' : 'outline'}
                            >
                              {driver.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}