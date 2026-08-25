export const COMPANY = {
  name: 'SPS Homes and Developers LLP',
  short: 'SPS',
  tagline: 'Addresses of Distinction',
  phone: '+91-9658669200',
  email: 'sandeepsundarlenka22@gmail.com',
  address: 'SPS Tower, Bandra Kurla Complex, Mumbai 400051, India',
  rera: 'RERA registrations available on request at the project sales office.',
}

export const NAV_LINKS = [
  { label: 'Promise', href: '#promise' },
  { label: 'Purpose', href: '#purpose' },
  { label: 'Presence', href: '#presence' },
  { label: 'Contact', href: '#contact' },
]

export interface Property {
  id: string
  video: string
  name: string
  locality: string
  city: string
  type: 'Residential' | 'Commercial' | 'Township'
  configuration: string
  status: 'Ready to Move' | 'Under Construction' | 'Newly Launched'
}

export const PROPERTIES: Property[] = [
  {
    id: 'property-1',
    video: 'https://sany-personal-22.s3.ap-south-1.amazonaws.com/property-1.mp4',
    name: 'Aranya Heights',
    locality: 'Powai',
    city: 'Mumbai',
    type: 'Residential',
    configuration: '3 & 4 BHK Sky Residences',
    status: 'Newly Launched',
  },
  {
    id: 'property-2',
    video: 'https://sany-personal-22.s3.ap-south-1.amazonaws.com/property-2.mp4',
    name: 'The Belvedere',
    locality: 'Worli',
    city: 'Mumbai',
    type: 'Residential',
    configuration: '4 & 5 BHK Penthouses',
    status: 'Under Construction',
  },
  {
    id: 'property-3',
    video: 'https://sany-personal-22.s3.ap-south-1.amazonaws.com/property-3.mp4',
    name: 'Sienna Court',
    locality: 'Koramangala',
    city: 'Bengaluru',
    type: 'Residential',
    configuration: '3 BHK Signature Homes',
    status: 'Ready to Move',
  },
  {
    id: 'property-4',
    video: 'https://sany-personal-22.s3.ap-south-1.amazonaws.com/property-4.mp4',
    name: 'Ilumine Bay',
    locality: 'ECR',
    city: 'Chennai',
    type: 'Township',
    configuration: 'Villas & Waterfront Plots',
    status: 'Newly Launched',
  },
  {
    id: 'property-5',
    video: 'https://sany-personal-22.s3.ap-south-1.amazonaws.com/property-5.mp4',
    name: 'The Meridian',
    locality: 'Golf Course Road',
    city: 'Gurugram',
    type: 'Residential',
    configuration: '4 BHK Estate Residences',
    status: 'Under Construction',
  },
  {
    id: 'property-6',
    video: 'https://sany-personal-22.s3.ap-south-1.amazonaws.com/property-6.mp4',
    name: 'Amaranth Quarters',
    locality: 'Jubilee Hills',
    city: 'Hyderabad',
    type: 'Residential',
    configuration: '3 & 4 BHK Garden Homes',
    status: 'Ready to Move',
  },
  {
    id: 'property-7',
    video: 'https://sany-personal-22.s3.ap-south-1.amazonaws.com/property-7.mp4',
    name: 'SPS Atrium',
    locality: 'Baner',
    city: 'Pune',
    type: 'Commercial',
    configuration: 'Grade-A Corporate Suites',
    status: 'Newly Launched',
  },
  {
    id: 'property-8',
    video: 'https://sany-personal-22.s3.ap-south-1.amazonaws.com/property-8.mp4',
    name: 'Verona Row',
    locality: 'Salt Lake',
    city: 'Kolkata',
    type: 'Residential',
    configuration: '3 BHK Boulevard Homes',
    status: 'Under Construction',
  },
  {
    id: 'property-9',
    video: 'https://sany-personal-22.s3.ap-south-1.amazonaws.com/property-9.mp4',
    name: 'The Regency Walk',
    locality: 'SG Highway',
    city: 'Ahmedabad',
    type: 'Residential',
    configuration: '4 BHK Duplex Residences',
    status: 'Ready to Move',
  },
  {
    id: 'property-10',
    video: 'https://sany-personal-22.s3.ap-south-1.amazonaws.com/property-10.mp4',
    name: 'Lakeshore Grove',
    locality: 'Kharadi',
    city: 'Pune',
    type: 'Township',
    configuration: 'Villas & Lake-facing Plots',
    status: 'Newly Launched',
  },
  {
    id: 'property-11',
    video: 'https://sany-personal-22.s3.ap-south-1.amazonaws.com/property-11.mp4',
    name: 'Nirvana Crescent',
    locality: 'Whitefield',
    city: 'Bengaluru',
    type: 'Residential',
    configuration: '2 & 3 BHK Elevated Homes',
    status: 'Ready to Move',
  },
]

export const PROMISE_PILLARS = [
  {
    title: 'Uncompromising Craft',
    copy: 'Every elevation, every fixture, every joint of stone is considered — nothing is standard, everything is specified.',
  },
  {
    title: 'Radical Transparency',
    copy: 'Live RERA disclosures, verified titles and a construction ledger you can audit at any hour of any day.',
  },
  {
    title: 'Timeless Design',
    copy: 'We commission architects who design for decades, not seasons — homes that appreciate in both value and meaning.',
  },
  {
    title: 'A Legacy Kept',
    copy: 'Three decades, zero delayed handovers. Our word is the only collateral we have ever needed.',
  },
]

export const PURPOSE_STATS = [
  { value: 32, suffix: '+', label: 'Years of Building Trust' },
  { value: 48, suffix: 'M', label: 'Sq. Ft. Delivered' },
  { value: 21000, suffix: '+', label: 'Families Homed' },
  { value: 9, suffix: '', label: 'Cities of Presence' },
]

export const CONFIGURATIONS = [
  '2 BHK',
  '3 BHK',
  '4 BHK',
  'Penthouse',
  'Villa',
  'Commercial',
]
