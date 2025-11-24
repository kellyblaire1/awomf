import {
  Award,
  BookOpen,
  Calendar,
  CircleCheckBig,
  ClipboardCheck,
  Compass,
  Cross,
  Download,
  Feather,
  Globe,
  GraduationCap,
  Heart,
  Lightbulb,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
  StarIcon,
  Target,
  Users,
} from 'lucide-react'

export const sectionNav = [
  { id: 'home', label: 'Home', icon: Cross },
  { id: 'about', label: 'About Us', icon: Users },
  { id: 'leadership', label: 'Leadership', icon: Users },
  { id: 'college', label: 'Bible College', icon: BookOpen },
  { id: 'events', label: 'Events', icon: Calendar },
  { id: 'contact', label: 'Contact', icon: Phone },
]

export const pageLinks = [
  { path: '/donate', label: 'Donate Now', showInHeader: true },
  { path: '/privacy', label: 'Privacy Policy', showInHeader: false },
  { path: '/terms', label: 'Terms & Conditions', showInHeader: false },
]

export const heroSlides = [
  {
    id: 'slide-1',
    heading: 'ABILITY WORLD OUTREACH',
    accent: 'MINISTERIAL FELLOWSHIP',
    description:
      "Building men with God's kingdom values, character and passion to reproduce leaders that will takeover leadership and enthrone Christ among nations.",
    image: '/1000201235-G_rFZybK.jpg',
    badge: 'Global Mandate · Africa · Europe',
  },
  {
    id: 'slide-2',
    heading: 'Online Bible College',
    accent: 'Spirit + Scholarship',
    description:
      'Flexible cohorts, digital classrooms, and prophetic mentorship designed to equip ministers wherever they are planted.',
    image: '/assets/1000201201-BGEHg_VS.jpg',
    badge: 'Enroll Anywhere · Certified',
  },
  {
    id: 'slide-3',
    heading: 'City Revival Labs',
    accent: 'Prayer · Advocacy · Care',
    description:
      'We convene leaders for strategic prayer, justice conversations, and relational healing that transforms entire cities.',
    image: '/assets/1000201227-C69NkMxD.jpg',
    badge: 'Prayer Labs · All Nations',
  },
]

export const heroHighlights = [
  {
    title: 'Leadership',
    subtitle: 'Development',
    icon: Users,
  },
  {
    title: 'Biblical',
    subtitle: 'Education',
    icon: BookOpen,
  },
  {
    title: 'Global',
    subtitle: 'Outreach',
    icon: Globe,
  },
]

export const missionStatements = [
  'Rebuilding altars in cities across Africa.',
  'Equipping pastors with Spirit-filled scholarship.',
  'Designing prophetic wellness pathways.',
  'Funding strategic prayer labs and justice work.',
  'Telling authentic kingdom stories from the field.',
]

export const ministryFocus = [
  {
    title: 'Global Missions Strategy',
    description: 'Coordinated outreaches, apostolic missions, and city-to-city prayer caravans in Africa, Europe, and North America.',
    icon: Compass,
  },
  {
    title: 'Ministerial Wellness Labs',
    description: 'Spiritual direction, sabbatical planning, and trauma-informed counseling cohorts for pastors and emerging leaders.',
    icon: Feather,
  },
  {
    title: 'Justice & Advocacy',
    description: 'Empowering churches to respond to education gaps, humanitarian crises, and civic reforms with Christ-centered solutions.',
    icon: Scale,
  },
  {
    title: 'Digital Discipleship Studio',
    description: 'Hybrid training, curated resources, and multilingual learning experiences for remote ministers and church planters.',
    icon: Sparkles,
  },
]

export const impactMetrics = [
  { label: 'Pastors in Covenant', value: '2,400+', detail: 'representing 18 nations and 53 cities' },
  { label: 'Scholarships Released', value: '120+', detail: 'Bible college and wellness grants annually' },
  { label: 'City Prayer Labs', value: '74', detail: 'quarterly strategic gatherings across Africa' },
]

export const aboutCards = [
  {
    title: 'Vision',
    text: "Building men with God's kingdom values, character and passion.",
    icon: Lightbulb,
    gradient: 'from-purple-600 to-purple-700',
  },
  {
    title: 'Mission',
    text: 'Reproducing men that will takeover leadership and enthrone Christ among nations.',
    icon: Target,
    gradient: 'from-blue-600 to-blue-700',
  },
  {
    title: 'Purpose',
    text: 'To provide a kingdom focus and safe ministerial support system, equipping emerging leaders and pastors with effective ministerial tools for Gods mandate.',
    icon: BookOpen,
    gradient: 'from-purple-700 to-purple-800',
  },
]

export const principles = [
  {
    title: 'Integrity',
    description: 'Integrity and authenticity among leaders is Paramount in our operations.',
    scripture: 'Prov.10:9, Prov.11:1',
    icon: CircleCheckBig,
  },
  {
    title: 'Balance',
    description: 'Balance in theology, preaching and teaching lifestyle in ministry is essential for maximum effectiveness.',
    scripture: 'Eccl.3:1-8, Matt.13:52',
    icon: Target,
  },
  {
    title: 'Equality among Members',
    description:
      'We will not show partiality, favoritism or preferential treatment to anyone regardless of ethnicity, tribes, size of ministry or gender.',
    scripture: 'Ps.78:72',
    icon: Users,
  },
  {
    title: 'Continual Growth & Learning',
    description:
      'Growing leaders have growing ministries, therefore we are committed to providing avenues for continual ministerial education and resources.',
    scripture: '1Tim.4:13, 2Tim.2:15',
    icon: GraduationCap,
  },
  {
    title: 'Servant Leadership',
    description:
      'Jesus exemplified a life of humility in leadership while on earth and as His followers we ought to imitate Him.',
    scripture: 'Matt.20:25-28',
    icon: Heart,
  },
  {
    title: 'Prophetic Relevance',
    description: 'We pray and trust God to used us as His mouth piece in this end time.',
    scripture: 'Joel 2:28',
    icon: Megaphone,
  },
]

export const leadershipStory = {
  image: '/assets/1000201235-G_rFZybK.jpg',
  description:
    'Our leadership team consists of seasoned ministers, apostles, prophets, and evangelists who bring decades of experience in ministry, education, and spiritual guidance. Each leader is committed to the vision of building kingdom-minded leaders.',
  stats: [
    { value: '13+', label: 'Leaders', icon: Award },
    { value: 'Global', label: 'Reach', icon: Globe },
  ],
}

export const leadershipTeam = [
  { name: 'Bishop Dr. Ability Dan', role: 'Presiding Bishop', region: 'Nigeria' },
  { name: 'Evang. Mrs. Regina Ability', role: 'Co-Founder', region: 'Nigeria' },
  { name: 'Prophet Dr. David Ola-Daniel', role: 'Prophetic Council', region: 'Abuja' },
  { name: 'Apt. Musa Jonathan', role: 'Regional Lead', region: 'Ghana' },
  { name: 'Apt. Dr. Ezra Peters', role: 'Academic Dean', region: 'South Africa' },
  { name: 'Apt. Dr. Ademola Andrew', role: 'City Missions Lead', region: 'Nigeria' },
  { name: 'Dr. Wunmi Vera Okocha', role: 'Global Outreach', region: 'Ghana' },
  { name: 'Apt. Adeshina Emmanuel', role: 'Formation Director', region: 'Kenya' },
  { name: 'Prophetess Dr. Bernice Okwezuzu', role: 'Prophetic Intercession', region: 'Nigeria' },
  { name: 'Apt. Innocent', role: 'Field Coordinator', region: 'Cameroon' },
  { name: 'Apt. Richard Darko', role: 'Community Pastor', region: 'Kenya' },
  { name: 'Bishop Dr. Solomon Deliverer', role: 'Council Member', region: 'Zambia' },
  { name: 'Apt. Dr. Felisters Maringe', role: 'Academic Advisor', region: 'Zimbabwe' },
]

export const collegeHighlights = [
  {
    title: 'Registration',
    description: 'Easy online enrollment process',
    icon: BookOpen,
  },
  {
    title: 'Downloadable Content',
    description: 'Access materials anytime',
    icon: Download,
  },
  {
    title: 'Available Courses',
    description: 'Comprehensive curriculum',
    icon: GraduationCap,
  },
  {
    title: 'Test & Approval',
    description: 'Certified completion',
    icon: CircleCheckBig,
  },
]

export const eventActivities = [
  'Monthly Ministers Fellowship',
  'Strategic Leadership Programs',
  'Outreaches, Conferences and Crusades',
]

export const upcomingEvents = [
  {
    title: 'Global Revival Summit',
    location: 'Lagos',
    year: '2026',
    description: 'A transformative gathering of believers from around the world',
  },
  {
    title: 'African Pastors Conference',
    location: 'South Africa',
    year: '2025',
    description: 'Empowering African church leaders for continental transformation',
  },
]

export const galleryImages = [
  { src: 'https://qzuxvvtj.manus.space/assets/1000201239-DM7za93M.jpg', alt: 'West African Pastors Conference' },
  { src: 'https://qzuxvvtj.manus.space/assets/1000201235-G_rFZybK.jpg', alt: 'Leadership Team Meeting' },
  { src: 'https://qzuxvvtj.manus.space/assets/1000201201-BGEHg_VS.jpg', alt: 'Bible College Graduation' },
  { src: 'https://qzuxvvtj.manus.space/assets/1000201227-C69NkMxD.jpg', alt: 'Worship Service' },
  { src: 'https://qzuxvvtj.manus.space/assets/1000201225-Buk8q5Cm.jpg', alt: 'Ordination Ceremony' },
  { src: 'https://qzuxvvtj.manus.space/assets/1000201237-DzWSpgiH.jpg', alt: 'Fellowship Gathering' },
  { src: 'https://qzuxvvtj.manus.space/assets/1000201233-DfWGDP1f.jpg', alt: 'Church Leaders' },
  { src: 'https://qzuxvvtj.manus.space/assets/1000201213-BTilHyxG.jpg', alt: 'Academic Achievement' },
]

export const donationPoints = [
  'Support ministerial education and training',
  'Fund conferences and leadership programs',
  'Enable global outreach initiatives',
  'Provide resources for emerging ministers',
]

export const donationOptions = [
  {
    title: 'Multiple Payment Methods',
    description: 'Credit/Debit Cards, Bank Transfers, Mobile Money',
  },
  {
    title: 'Secure Transactions',
    description: 'SSL encrypted and PCI compliant payment processing',
  },
  {
    title: 'Mobile Optimized',
    description: 'Fast loading and optimized for phones & tablets',
  },
]

export const contactDetails = [
  {
    title: 'Address',
    description: ['9, Elemoro Palace Road', 'Ibeju Lekki, Lagos Nigeria'],
    icon: MapPin,
  },
  {
    title: 'Phone',
    description: ['+2348071318105', '+2349075429883'],
    icon: Phone,
  },
  {
    title: 'Email',
    description: ['abilityadvanceschool@gmail.com'],
    icon: Mail,
  },
]

export const officeHours = [
  { label: 'Monday - Friday', value: '9:00 AM - 5:00 PM' },
  { label: 'Saturday', value: '10:00 AM - 2:00 PM' },
  { label: 'Sunday', value: 'Service Hours' },
]

export const featuredEvents = [
  {
    title: 'Awaken Nations Summit',
    date: 'July 18 – 20, 2025',
    theme: 'Rebuilding Altars, Releasing Revival',
    location: 'Lagos, Nigeria',
    image: '/assets/1000201227-C69NkMxD.jpg',
  },
  {
    title: 'Continental Pastors Intensive',
    date: 'October 9 – 11, 2025',
    theme: 'Healthy Leaders, Healthy Churches',
    location: 'Cape Town, South Africa',
    image: '/assets/1000201233-DfWGDP1f.jpg',
  },
]

export const testimonies = [
  {
    quote:
      'AWOMF rebuilt my theology and my confidence. I returned to Sierra Leone with a renewed mandate and a team of mentors walking with me.',
    name: 'Pastor Sorie Kargbo',
    role: 'Lead Pastor, House of Grace',
  },
  {
    quote:
      'The Bible college is both scholarly and Spirit-filled. Our entire staff college now uses the framework for training emerging clergy.',
    name: 'Rev. Mildred Akano',
    role: 'Academic Director, Streams of Life',
  },
  {
    quote:
      'Monthly wellness cohorts reminded me how to breathe again. The fellowship feels like family across continents.',
    name: 'Apostle Daniel Kwesi',
    role: 'Missionary, Kingdom Embassy',
  },
]

export const givingHighlights = [
  {
    label: 'Scholarships Awarded',
    value: '120+',
    detail: 'full and partial scholarships released annually',
  },
  {
    label: 'Mission Fields Funded',
    value: '42',
    detail: 'city outreaches, crusades & chaplaincy work',
  },
  {
    label: 'Pastors Supported',
    value: '310',
    detail: 'wellness grants and resource packs',
  },
]

export const donationChannels = [
  {
    title: 'Bank Transfer',
    description: 'AWOMF Global Missions Account · 0045123417 · UBA',
  },
  {
    title: 'International Wire',
    description: 'Swift: UNAFNGLA · Ability World Outreach',
  },
  {
    title: 'Mobile Money',
    description: 'MTN Mobile Money · +2348071318105',
  },
]

export const privacySections = [
  {
    title: 'Information We Collect',
    points: [
      'Contact data provided through forms, event registrations, or partnerships.',
      'Donation records used solely for receipts, stewardship, and compliance.',
      'Learning preferences submitted during Bible college enrollment for course assignments.',
    ],
  },
  {
    title: 'How We Use Information',
    points: [
      'To communicate ministry updates, answer inquiries, and provide pastoral care.',
      'To process donations, issue statements, and comply with financial regulations.',
      'To curate discipleship resources, cohorts, and prayer alerts tailored to your interests.',
    ],
  },
  {
    title: 'Your Choices & Rights',
    points: [
      'You may request updates or deletion of personal data anytime by emailing abilityadvanceschool@gmail.com.',
      'Unsubscribe links are included in every newsletter. Giving statements remain for auditing purposes.',
      'Data is stored on secure, access-controlled systems monitored by our compliance team.',
    ],
  },
]

export const termsSections = [
  {
    title: 'Use of Resources',
    points: [
      'All course content, videos, and guides remain the intellectual property of AWOMF and may not be resold.',
      'Churches are free to adapt outlines for in-house discipleship provided attribution is maintained.',
    ],
  },
  {
    title: 'Event Participation',
    points: [
      'Registrations are transferable but non-refundable within 10 days of an event due to venue commitments.',
      'Attendees agree to abide by the code of conduct and respect set ministry protocols.',
    ],
  },
  {
    title: 'Donor Commitments',
    points: [
      'Recurring donations can be paused or cancelled by contacting our finance desk with five days notice.',
      'We reserve the right to redirect funds to urgent relief efforts when crises demand swift action.',
    ],
  },
]

export const accentIcons = {
  verify: CircleCheckBig,
  trust: ShieldCheck,
  rating: StarIcon,
  care: Feather,
}
