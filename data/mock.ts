import {
  BadgeDollarSign,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  Car,
  ChartNoAxesCombined,
  CircleDollarSign,
  Clock3,
  CreditCard,
  Crown,
  Headphones,
  MapPinned,
  Plane,
  Route,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
  Wallet
} from "lucide-react";

export const navItems = [
  { href: "/services", label: "Services" },
  { href: "/corporate", label: "Corporate" },
  { href: "/fleet-partner", label: "Fleet" },
  { href: "/driver", label: "Drivers" },
  { href: "/pricing", label: "Pricing" },
  { href: "/demo/passenger", label: "Demo" }
];

export const services = [
  {
    title: "GOLD RIDE",
    description: "On-demand city rides with premium dispatch and clear ETA.",
    icon: Car,
    accent: "text-gold-100"
  },
  {
    title: "GOLD EXECUTIVE",
    description: "Certified chauffeur service for VIP and business travel.",
    icon: Crown,
    accent: "text-gold-100"
  },
  {
    title: "GOLD AIRPORT",
    description: "Scheduled airport transfer with concierge-grade reliability.",
    icon: Plane,
    accent: "text-signal-cyan"
  },
  {
    title: "GOLD BUSINESS",
    description: "Corporate transport, approvals, expense control, and billing.",
    icon: BriefcaseBusiness,
    accent: "text-signal-green"
  },
  {
    title: "GOLD RENTAL",
    description: "Fleet marketplace for rental partners and long-hour bookings.",
    icon: Truck,
    accent: "text-gold-100"
  },
  {
    title: "GOLD VIP",
    description: "Luxury mobility membership with priority booking and support.",
    icon: Sparkles,
    accent: "text-gold-100"
  }
];

export const metrics = [
  { label: "Target LCP", value: "< 2.5s" },
  { label: "Demo screens", value: "20" },
  { label: "User sides", value: "4" },
  { label: "A11y target", value: "85+" }
];

export const passengerTabs = [
  { href: "/demo/passenger", label: "Home" },
  { href: "/demo/passenger/booking", label: "Booking" },
  { href: "/demo/passenger/tracking", label: "Tracking" },
  { href: "/demo/passenger/wallet", label: "Wallet" },
  { href: "/demo/passenger/membership", label: "VIP" },
  { href: "/demo/passenger/activity", label: "Activity" }
];

export const driverTabs = [
  { href: "/demo/driver", label: "Dashboard" },
  { href: "/demo/driver/request", label: "Request" },
  { href: "/demo/driver/earnings", label: "Earnings" }
];

export const vehicleOptions = [
  { name: "Economy", eta: "4 min", fare: 27, meta: "Clean city ride" },
  { name: "Business", eta: "6 min", fare: 42, meta: "Comfort sedan" },
  { name: "Executive", eta: "8 min", fare: 68, meta: "Certified chauffeur" },
  { name: "VIP SUV", eta: "10 min", fare: 96, meta: "Luxury multi-seat" }
];

export const transactions = [
  { title: "Airport transfer", amount: "-$42", meta: "Today, 09:21" },
  { title: "Wallet top up", amount: "+$120", meta: "Yesterday" },
  { title: "VIP reward credit", amount: "+$15", meta: "May 8" }
];

export const fleetVehicles = [
  { plate: "GL-1207", model: "Toyota Alphard", driver: "Raka Putra", status: "Active", revenue: "$1,920" },
  { plate: "GL-2219", model: "Camry Hybrid", driver: "Maya Santoso", status: "Maintenance", revenue: "$860" },
  { plate: "GL-8421", model: "Mercedes S-Class", driver: "Dimas Arjuna", status: "Active", revenue: "$2,440" }
];

export const adminModules = [
  { title: "User management", value: "18.4K", icon: Users },
  { title: "Driver verification", value: "246 pending", icon: ShieldCheck },
  { title: "Ride analytics", value: "92% accepted", icon: ChartNoAxesCombined },
  { title: "Pricing engine", value: "1.18x avg", icon: BadgeDollarSign },
  { title: "Payments", value: "$284K", icon: CreditCard },
  { title: "Support queue", value: "34 open", icon: Headphones }
];

export const publicPages = {
  about: {
    title: "Mobility infrastructure for premium Southeast Asia transport.",
    kicker: "About Gold Lion",
    body: "Gold Lion combines ride hailing, executive chauffeur service, corporate transport, fleet aggregation, and airport transfer into one premium-hybrid marketplace under KING DAVID SERVICE Holding.",
    highlights: ["Digital Transportation Infrastructure Layer", "B2C and B2B marketplace", "Premium mobility with scalable operations"]
  },
  services: {
    title: "One transport ecosystem, multiple revenue engines.",
    kicker: "Services",
    body: "From on-demand rides to white-glove executive mobility, every service is designed as a frontend-ready product module for investor and partner demos.",
    highlights: services.map((service) => service.title)
  },
  corporate: {
    title: "Corporate transport with approvals, billing, and travel visibility.",
    kicker: "Corporate Portal",
    body: "The corporate layer supports employee transport, monthly billing, approval workflow, corporate wallet, expense tracking, and future API integration.",
    highlights: ["Employee transport", "Approval workflow", "Monthly billing", "Travel dashboard"]
  },
  "fleet-partner": {
    title: "Fleet owners get utilization, assignment, revenue, and maintenance views.",
    kicker: "Fleet Partner",
    body: "Gold Lion gives rental companies and fleet owners a digital operating layer for active vehicles, driver assignment, revenue analytics, maintenance scheduling, and financing opportunities.",
    highlights: ["Vehicle monitoring", "Revenue dashboard", "Maintenance schedule", "Insurance visibility"]
  },
  driver: {
    title: "A driver ecosystem built around earnings, tiers, and smart dispatch.",
    kicker: "Gold Driver+",
    body: "The driver experience includes online/offline mode, heatmap demand, incoming requests, incentive progress, daily payout, wallet, rating, and tiering.",
    highlights: ["Bronze to Platinum tiers", "Incentive engine", "Smart dispatch", "Daily payout"]
  },
  pricing: {
    title: "Membership tiers for passengers, drivers, and corporate mobility.",
    kicker: "Pricing",
    body: "Pricing is presented as demo-ready static tiers: passenger VIP, driver subscription, and corporate/fleet monthly plans.",
    highlights: ["Gold VIP $29/mo", "Driver+ $19/mo", "Corporate custom", "Fleet SaaS custom"]
  },
  contact: {
    title: "Static contact surface for investor, fleet, and corporate leads.",
    kicker: "Contact",
    body: "This form is intentionally frontend-only for the demo. It shows the planned lead capture flow without sending data to a backend.",
    highlights: ["Investor inquiry", "Fleet partnership", "Corporate transport", "Driver onboarding"]
  },
  blog: {
    title: "News and mobility intelligence placeholder.",
    kicker: "Blog",
    body: "A lightweight editorial placeholder for future announcements, market insights, and product updates.",
    highlights: ["Market notes", "Product updates", "Partner stories", "Roadmap insights"]
  }
} as const;

export type PublicSlug = keyof typeof publicPages;

export const workflowSteps = [
  { title: "Book", detail: "Passenger enters pickup and destination.", icon: MapPinned },
  { title: "Dispatch", detail: "Pricing and dispatch match the best nearby driver.", icon: Route },
  { title: "Track", detail: "Realtime ETA, driver profile, and safety controls.", icon: Clock3 },
  { title: "Settle", detail: "Wallet escrow, payout, rewards, and analytics.", icon: Wallet }
];

export const dashboardStats = [
  { label: "Today earnings", value: "$328", icon: CircleDollarSign },
  { label: "Acceptance", value: "94%", icon: BarChart3 },
  { label: "Online drivers", value: "1,284", icon: Users },
  { label: "Fleet revenue", value: "$84K", icon: Building2 }
];
