export interface Property {
  id: number;
  name: string;
  type: 'Villa' | 'Apartment' | 'Plot';
  status: 'Ready to Move' | 'Upcoming' | 'Premium';
  location: string;
  area: string;
  price: number;
  priceDisplay: string;
  bhk: string;
  sqft: number;
  landArea?: string;
  image: string;
  images: string[];
  amenities: string[];
  description: string;
  nearby: { name: string; distance: string }[];
  featured: boolean;
  coordinates: { lat: number; lng: number };
}

export const properties: Property[] = [
  {
    id: 1,
    name: 'The Royal Palm Villa',
    type: 'Villa',
    status: 'Ready to Move',
    location: 'Kochi, Kerala',
    area: 'Kakkanad',
    price: 18500000,
    priceDisplay: '₹1.85 Cr',
    bhk: '4 BHK',
    sqft: 5200,
    landArea: '15 Cents',
    image: 'https://images.pexels.com/photos/210017/pexels-photo-210017.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    images: [
      'https://images.pexels.com/photos/210017/pexels-photo-210017.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/210259/pexels-photo-210259.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    amenities: ['Private Pool', 'Smart Home', 'Home Theater', 'Wine Cellar', 'Garden', 'Security', 'Car Garage'],
    description: 'An architectural masterpiece blending modern elegance with traditional charm. This 4 BHK villa features premium Italian marble flooring, a private infinity pool, and panoramic views of the lush green surroundings.',
    nearby: [
      { name: 'Lulu Mall', distance: '5 km' },
      { name: 'Cochin International Airport', distance: '25 km' },
      { name: 'SmartCity', distance: '3 km' },
    ],
    featured: true,
    coordinates: { lat: 10.0121, lng: 76.3532 },
  },
  {
    id: 2,
    name: 'Azure Heights',
    type: 'Apartment',
    status: 'Premium',
    location: 'Trivandrum, Kerala',
    area: 'Technopark',
    price: 9500000,
    priceDisplay: '₹95 Lakhs',
    bhk: '3 BHK',
    sqft: 2400,
    image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    images: [
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/210259/pexels-photo-210259.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    amenities: ['Clubhouse', 'Gym', 'Swimming Pool', 'Tennis Court', 'Jogging Track', '24/7 Security', 'Power Backup'],
    description: 'Luxury high-rise living at its finest. Azure Heights offers breathtaking sea views, world-class amenities, and proximity to the IT hub of Trivandrum.',
    nearby: [
      { name: 'Technopark Phase 3', distance: '1 km' },
      { name: 'Kovalam Beach', distance: '8 km' },
      { name: 'Trivandrum Airport', distance: '12 km' },
    ],
    featured: true,
    coordinates: { lat: 8.5563, lng: 76.8782 },
  },
  {
    id: 3,
    name: 'Golden Horizon Estate',
    type: 'Plot',
    status: 'Upcoming',
    location: 'Thrissur, Kerala',
    area: 'Guruvayur Road',
    price: 4500000,
    priceDisplay: '₹45 Lakhs',
    bhk: 'NA',
    sqft: 0,
    landArea: '25 Cents',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    images: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    amenities: ['Corner Plot', 'Road Frontage', 'Well Water', 'Electricity Connection', 'Boundary Wall'],
    description: 'Prime residential plot in a fast-developing area. Perfect for building your dream home with excellent connectivity to Guruvayur and Thrissur city.',
    nearby: [
      { name: 'Guruvayur Temple', distance: '4 km' },
      { name: 'Thrissur Railway Station', distance: '15 km' },
      { name: 'NH 66', distance: '2 km' },
    ],
    featured: true,
    coordinates: { lat: 10.5195, lng: 76.2143 },
  },
  {
    id: 4,
    name: 'The Emerald Villa',
    type: 'Villa',
    status: 'Premium',
    location: 'Kottayam, Kerala',
    area: 'Kumarakom',
    price: 32000000,
    priceDisplay: '₹3.2 Cr',
    bhk: '5 BHK',
    sqft: 7500,
    landArea: '20 Cents',
    image: 'https://images.pexels.com/photos/210259/pexels-photo-210259.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    images: [
      'https://images.pexels.com/photos/210259/pexels-photo-210259.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/210017/pexels-photo-210017.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    amenities: ['Private Lake Access', 'Infinity Pool', 'Ayurveda Spa', 'Outdoor BBQ', 'Boat Jetty', 'Staff Quarters', 'EV Charging'],
    description: 'A waterfront paradise overlooking the serene Vembanad Lake. This architectural gem features sustainable design, private boat access, and world-class luxury amenities.',
    nearby: [
      { name: 'Kumarakom Bird Sanctuary', distance: '2 km' },
      { name: 'Kumarakom Lake Resort', distance: '1 km' },
      { name: 'Kottayam Town', distance: '16 km' },
    ],
    featured: true,
    coordinates: { lat: 9.6167, lng: 76.4333 },
  },
  {
    id: 5,
    name: 'Platinum Towers',
    type: 'Apartment',
    status: 'Ready to Move',
    location: 'Calicut, Kerala',
    area: 'Mavoor Road',
    price: 7200000,
    priceDisplay: '₹72 Lakhs',
    bhk: '3 BHK',
    sqft: 1850,
    image: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    images: [
      'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    amenities: ['Rooftop Infinity Pool', 'State-of-art Gym', 'Mini Theater', 'Party Hall', 'Kids Play Area', 'Car Parking'],
    description: 'Contemporary urban living in the heart of Calicut. Premium finishes, smart home features, and stunning city views make this a perfect investment.',
    nearby: [
      { name: 'Calicut Beach', distance: '4 km' },
      { name: 'Calicut Railway Station', distance: '2 km' },
      { name: 'Focus Mall', distance: '1 km' },
    ],
    featured: false,
    coordinates: { lat: 11.2575, lng: 75.7848 },
  },
  {
    id: 6,
    name: 'Royal Garden Villa',
    type: 'Villa',
    status: 'Ready to Move',
    location: 'Kochi, Kerala',
    area: 'Panampilly Nagar',
    price: 15000000,
    priceDisplay: '₹1.5 Cr',
    bhk: '4 BHK',
    sqft: 3800,
    landArea: '12 Cents',
    image: 'https://images.pexels.com/photos/209315/pexels-photo-209315.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    images: [
      'https://images.pexels.com/photos/209315/pexels-photo-209315.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/210017/pexels-photo-210017.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    amenities: ['Landscaped Garden', 'Solar Powered', 'Rainwater Harvesting', 'Modular Kitchen', 'Home Automation', '3 Car Garage'],
    description: 'An eco-luxury villa in Kochi\'s most prestigious neighborhood. Features sustainable design without compromising on opulence.',
    nearby: [
      { name: 'Lulu Mall', distance: '3 km' },
      { name: 'Marine Drive', distance: '4 km' },
      { name: 'Kochi Metro', distance: '500 m' },
    ],
    featured: false,
    coordinates: { lat: 9.9667, lng: 76.3000 },
  },
  {
    id: 7,
    name: 'Sunrise Valley Plot',
    type: 'Plot',
    status: 'Ready to Move',
    location: 'Alappuzha, Kerala',
    area: 'Cherthala',
    price: 2800000,
    priceDisplay: '₹28 Lakhs',
    bhk: 'NA',
    sqft: 0,
    landArea: '18 Cents',
    image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    images: [
      'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    amenities: ['Road Access', 'Water Connection', 'Electricity', 'Compound Wall', 'Paved Driveway'],
    description: 'Serene and peaceful residential plot in the backwater region of Alappuzha. Ideal for a vacation home or retreat.',
    nearby: [
      { name: 'Alappuzha Beach', distance: '10 km' },
      { name: 'Vembanad Lake', distance: '2 km' },
      { name: 'NH 47', distance: '3 km' },
    ],
    featured: false,
    coordinates: { lat: 9.5429, lng: 76.3444 },
  },
  {
    id: 8,
    name: 'Infinity Sky Residences',
    type: 'Apartment',
    status: 'Upcoming',
    location: 'Kochi, Kerala',
    area: 'Edappally',
    price: 12500000,
    priceDisplay: '₹1.25 Cr',
    bhk: '4 BHK',
    sqft: 3200,
    image: 'https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    images: [
      'https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    amenities: ['Sky Lounge', 'Helipad Access', 'Concierge Service', 'Private Elevator', 'Smart Home', 'Premium Gym', 'Infinity Pool'],
    description: 'Ultra-premium high-rise residences offering unparalleled luxury. Direct mall access and world-class amenities define this project.',
    nearby: [
      { name: 'Lulu Mall', distance: '200 m' },
      { name: 'Edappally Metro', distance: '500 m' },
      { name: 'NH 66', distance: '1 km' },
    ],
    featured: true,
    coordinates: { lat: 10.0293, lng: 76.3075 },
  },
];

export const locations = [
  'Kochi, Kerala',
  'Trivandrum, Kerala',
  'Thrissur, Kerala',
  'Kottayam, Kerala',
  'Calicut, Kerala',
  'Alappuzha, Kerala',
];

export const stats = [
  { value: 250, suffix: '+', label: 'Premium Properties' },
  { value: 1000, suffix: '+', label: 'Happy Families' },
  { value: 20, suffix: '+', label: 'Prime Locations' },
  { value: 25, suffix: '+', label: 'Years of Excellence' },
];

export const testimonials = [
  {
    id: 1,
    name: 'Rajesh Menon',
    role: 'Businessman',
    location: 'Dubai',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
    text: 'AUREN ESTATES helped us find our dream villa in Kochi. The attention to detail and personalized service was exceptional. A truly world-class experience.',
  },
  {
    id: 2,
    name: 'Priya Nair',
    role: 'Doctor',
    location: 'London',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    text: 'As an NRI, finding the right property from abroad was challenging. The team at AUREN made the entire process seamless and stress-free.',
  },
  {
    id: 3,
    name: 'Mohammed Ali',
    role: 'Investor',
    location: 'Abu Dhabi',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    text: 'Outstanding investment advice and property selection. The ROI on the plots I purchased has exceeded expectations. Highly professional team.',
  },
];

export const lifestyleImages = [
  {
    image: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Modern Architecture',
    description: 'Contemporary designs that inspire',
  },
  {
    image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Premium Interiors',
    description: 'Spaces crafted for elegance',
  },
  {
    image: 'https://images.pexels.com/photos/209315/pexels-photo-209315.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Landscape Living',
    description: 'Nature meets luxury',
  },
];
