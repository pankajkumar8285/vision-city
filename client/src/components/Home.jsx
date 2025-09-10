import { useState } from 'react';
import { Search, ChevronDown, Menu, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Home() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            id: 1,
            title: "BOLLYWOOD MAGIC",
            subtitle: "with",
            artist: "SACHET PARAMPARA",
            event: "Live Concert",
            date: "28 September | New Delhi",
            bgGradient: "from-purple-900 via-pink-600 to-yellow-400",
            image: "/assets/img1.jpg"
        },
        {
            id: 2,
            title: "MUSIC FESTIVAL",
            subtitle: "featuring",
            artist: "TOP ARTISTS",
            event: "Live Performance",
            date: "15 October | Mumbai",
            bgGradient: "from-blue-900 via-purple-600 to-pink-400",
            image: "/assets/img2.jpeg"
        },
        // {
        //     id: 3,
        //     title: "COMEDY NIGHT",
        //     subtitle: "with",
        //     artist: "STAND UP STARS",
        //     event: "Comedy Show",
        //     date: "22 September | Bangalore",
        //     bgGradient: "from-green-900 via-blue-600 to-purple-400",
        //     image: "/assets/img3.jpeg"
        // }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <div className="flex items-center">
                            <div className="text-2xl font-bold">
                                <span className="text-gray-800">vision</span>
                                {/* <span className="text-red-500 bg-red-500 text-white px-1 rounded">my</span> */}
                                <span className="text-red-500 bg-red-500 text-white px-1 rounded">City</span>
                            </div>
                        </div>

                        {/* Search Bar */}
                        <div className="flex-1 max-w-md mx-8">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                <input
                                    type="text"
                                    placeholder="Search "
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                />
                            </div>
                        </div>

                        {/* Location and Sign In */}
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1 text-gray-700 cursor-pointer">
                                <span>Bareilly</span>
                                <ChevronDown className="h-4 w-4" />
                            </div>
                            <button className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors">
                                Sign in
                            </button>
                            <Menu className="h-6 w-6 text-gray-700 cursor-pointer" />
                        </div>
                    </div>
                </div>
            </header>

            {/* Navigation Menu */}
            <nav className="bg-gray-50 border-b">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center space-x-8 h-12">
                        <a href="#" className="text-gray-700 hover:text-red-500 font-medium">Home</a>
                        <a href="#" className="text-gray-700 hover:text-red-500 font-medium">About Us</a>
                        <a href="#" className="text-gray-700 hover:text-red-500 font-medium">Service</a>
                        <a href="#" className="text-gray-700 hover:text-red-500 font-medium">Population</a>
                        <a href="#" className="text-gray-700 hover:text-red-500 font-medium">Resources</a>
                        <a href="#" className="text-gray-700 hover:text-red-500 font-medium">Contact</a>
                        <div className="flex-1"></div>
                        {/* <a href="#" className="text-gray-700 hover:text-red-500 text-sm">ListYourShow</a>
            <a href="#" className="text-gray-700 hover:text-red-500 text-sm">Corporates</a>
            <a href="#" className="text-gray-700 hover:text-red-500 text-sm">Offers</a>
            <a href="#" className="text-gray-700 hover:text-red-500 text-sm">Gift Cards</a> */}
                    </div>
                </div>
            </nav>

            {/* Image Slider */}
            <div className="relative h-96 overflow-hidden">
                <div
                    className="flex transition-transform duration-500 ease-in-out h-full"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    {slides.map((slide, index) => (
                        <div
                            key={slide.id}
                            className="min-w-full h-full relative"
                        >
                            <img
                                src={slide.image}
                                alt={`Slide ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ))}
                </div>

                {/* Navigation Arrows */}
                <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all"
                >
                    <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all"
                >
                    <ChevronRight className="h-6 w-6" />
                </button>

                {/* Dots Indicator */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-3 h-3 rounded-full transition-all ${index === currentSlide ? 'bg-white' : 'bg-white/50'
                                }`}
                        />
                    ))}
                </div>
            </div>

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
                                    src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=300&h=400&fit=crop"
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
                                    <h3 className="text-xl text-white font-bold mb-1">Citizen</h3>
                                    {/* <p className="text-gray-300 text-sm">Hindi</p> */}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* More Resources Button */}
                    <div className="text-center">
                        <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 inline-flex items-center">
                            More Resources
                            <ChevronRight className="ml-2 h-5 w-5" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Heat Maps Section */}
            < section className="bg-white py-16" >
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Bareilly City Analytics</h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Population Heat Map */}
                        <div className="bg-white rounded-lg shadow-lg p-6 border">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                                <div className="w-4 h-4 bg-red-500 rounded-full mr-3"></div>
                                Population Density
                            </h3>
                            <div className="relative">
                                <div className="grid grid-cols-10 gap-1 mb-4">
                                    {Array.from({ length: 100 }, (_, i) => {
                                        const intensity = Math.random();
                                        let color = 'bg-green-200';
                                        if (intensity > 0.7) color = 'bg-red-500';
                                        else if (intensity > 0.5) color = 'bg-orange-400';
                                        else if (intensity > 0.3) color = 'bg-yellow-300';
                                        else if (intensity > 0.1) color = 'bg-green-300';

                                        return (
                                            <div
                                                key={i}
                                                className={`w-6 h-6 ${color} rounded-sm hover:scale-110 transition-transform cursor-pointer`}
                                                title={`Density: ${Math.round(intensity * 100)}%`}
                                            />
                                        );
                                    })}
                                </div>
                                <div className="flex justify-between items-center text-sm text-gray-600">
                                    <span>Low Density</span>
                                    <div className="flex space-x-2">
                                        <div className="w-4 h-4 bg-green-200 rounded"></div>
                                        <div className="w-4 h-4 bg-green-300 rounded"></div>
                                        <div className="w-4 h-4 bg-yellow-300 rounded"></div>
                                        <div className="w-4 h-4 bg-orange-400 rounded"></div>
                                        <div className="w-4 h-4 bg-red-500 rounded"></div>
                                    </div>
                                    <span>High Density</span>
                                </div>
                                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-700">
                                        <strong>Peak Areas:</strong> Civil Lines, Cantonment, Railway Station
                                    </p>
                                    <p className="text-sm text-gray-700 mt-1">
                                        <strong>Total Population:</strong> ~9.8 Lakh (2023 est.)
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Traffic Heat Map */}
                        <div className="bg-white rounded-lg shadow-lg p-6 border">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                                <div className="w-4 h-4 bg-blue-500 rounded-full mr-3"></div>
                                Traffic Density
                            </h3>
                            <div className="relative">
                                <div className="grid grid-cols-10 gap-1 mb-4">
                                    {Array.from({ length: 100 }, (_, i) => {
                                        const intensity = Math.random();
                                        let color = 'bg-blue-200';
                                        if (intensity > 0.8) color = 'bg-red-600';
                                        else if (intensity > 0.6) color = 'bg-red-400';
                                        else if (intensity > 0.4) color = 'bg-yellow-400';
                                        else if (intensity > 0.2) color = 'bg-blue-300';

                                        return (
                                            <div
                                                key={i}
                                                className={`w-6 h-6 ${color} rounded-sm hover:scale-110 transition-transform cursor-pointer`}
                                                title={`Traffic: ${Math.round(intensity * 100)}%`}
                                            />
                                        );
                                    })}
                                </div>
                                <div className="flex justify-between items-center text-sm text-gray-600">
                                    <span>Light Traffic</span>
                                    <div className="flex space-x-2">
                                        <div className="w-4 h-4 bg-blue-200 rounded"></div>
                                        <div className="w-4 h-4 bg-blue-300 rounded"></div>
                                        <div className="w-4 h-4 bg-yellow-400 rounded"></div>
                                        <div className="w-4 h-4 bg-red-400 rounded"></div>
                                        <div className="w-4 h-4 bg-red-600 rounded"></div>
                                    </div>
                                    <span>Heavy Traffic</span>
                                </div>
                                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-700">
                                        <strong>Congested Areas:</strong> CB Ganj, Pilibhit Road, Station Road
                                    </p>
                                    <p className="text-sm text-gray-700 mt-1">
                                        <strong>Peak Hours:</strong> 8-10 AM, 5-7 PM
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Real-time Updates */}
                    <div className="mt-12 text-center">
                        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-6 inline-block">
                            <h4 className="text-lg font-bold mb-2">Live Updates</h4>
                            <p className="text-sm opacity-90">Data refreshed every 15 minutes</p>
                            <div className="flex justify-center space-x-4 mt-4">
                                <div className="text-center">
                                    <div className="text-2xl font-bold">73%</div>
                                    <div className="text-xs">Avg Traffic</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold">1.2K</div>
                                    <div className="text-xs">Density/km²</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >
        </div>

    );
}