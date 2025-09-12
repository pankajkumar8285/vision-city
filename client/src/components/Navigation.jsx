// import { useState } from 'react';
// import { Button } from './ui/button.jsx';
// import { Menu, X } from 'lucide-react';

// export function Navigation({ currentPage, onPageChange }) {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const navItems = [
//     { id: 'home', label: 'Home' },
//     { id: 'water', label: 'Water Portal' },
//     { id: 'citizen', label: 'Citizen Portal' },
//     { id: 'utility', label: 'Utility Dashboard' },
//     { id: 'logistics', label: 'Logistics Portal' },
//     { id: 'transport', label: 'Transport Portal' },
//   ];

//   return (
//     <nav className="bg-primary text-primary-foreground shadow-lg">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           <div className="flex items-center">
//             <h1 className="text-xl font-bold">Smart City</h1>
//           </div>
          
//           {/* Desktop Navigation */}
//           <div className="hidden md:block">
//             <div className="ml-10 flex items-baseline space-x-4">
//               {navItems.map((item) => (
//                 <Button
//                   key={item.id}
//                   variant={currentPage === item.id ? "secondary" : "ghost"}
//                   onClick={() => onPageChange(item.id)}
//                   className={currentPage === item.id ? "bg-secondary text-secondary-foreground" : "text-primary-foreground hover:bg-primary/80"}
//                 >
//                   {item.label}
//                 </Button>
//               ))}
//             </div>
//           </div>
          
//           {/* Mobile menu button */}
//           <div className="md:hidden">
//             <Button
//               variant="ghost"
//               size="sm"
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="text-primary-foreground"
//             >
//               {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </Button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       {isMenuOpen && (
//         <div className="md:hidden">
//           <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-primary/95">
//             {navItems.map((item) => (
//               <Button
//                 key={item.id}
//                 variant={currentPage === item.id ? "secondary" : "ghost"}
//                 onClick={() => {
//                   onPageChange(item.id);
//                   setIsMenuOpen(false);
//                 }}
//                 className={`w-full justify-start ${
//                   currentPage === item.id
//                     ? "bg-secondary text-secondary-foreground"
//                     : "text-primary-foreground hover:bg-primary/80"
//                 }`}
//               >
//                 {item.label}
//               </Button>
//             ))}
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }