import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Car,
  Check,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  CreditCard,
  Gauge,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Wallet,
  X
} from "lucide-react";
import {
  adminModules,
  dashboardStats,
  driverTabs,
  fleetVehicles,
  metrics,
  navItems,
  passengerTabs,
  publicPages,
  services,
  transactions,
  vehicleOptions,
  workflowSteps,
  type PublicSlug
} from "@/data/mock";
import { cx, formatCurrency } from "@/lib/utils";

function BrandMark() {
  return (
    <Link href="/" className="flex min-h-11 items-center gap-3 rounded-full focus:outline-none focus:ring-2 focus:ring-gold-400">
      <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-400/50 bg-gold-line font-display text-sm font-black text-ink shadow-gold">
        GL
      </span>
      <span className="leading-tight">
        <span className="block font-display text-sm font-bold tracking-[0.18em] text-white">GOLD LION</span>
        <span className="text-xs text-white/50">Transport Marketplace</span>
      </span>
    </Link>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen overflow-hidden bg-radial-gold">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/75 backdrop-blur-2xl">
        <nav className="container-shell flex min-h-16 items-center justify-between gap-4 py-3" aria-label="Primary">
          <BrandMark />
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-white/70 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-gold-400"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Link href="/contact" className="hidden ghost-button sm:inline-flex">
              Contact sales
            </Link>
            <Link href="/demo/passenger" className="gold-button">
              Open demo <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <button className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.045] text-white lg:hidden" aria-label="Open navigation">
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>
      {children}
      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <BrandMark />
        <div className="flex flex-wrap gap-3 text-sm text-white/50">
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/services" className="hover:text-white">Services</Link>
          <Link href="/demo/admin" className="hover:text-white">Admin demo</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
        </div>
      </div>
    </footer>
  );
}

export function LandingPage() {
  return (
    <SiteShell>
      <main>
        <section className="container-shell grid min-h-[calc(100vh-5rem)] items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <div className="max-w-3xl">
            <p className="eyebrow">Under KING DAVID SERVICE Holding</p>
            <h1 className="mt-5 font-display text-5xl font-black leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              Premium transport marketplace for rides, fleets, and corporate mobility.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              A frontend-only Next.js demo shaped from the Gold Lion blueprint: passenger booking, driver dispatch,
              fleet operations, wallet, membership, and admin analytics in one investor-ready interface.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/demo/passenger" className="gold-button">
                Try passenger flow <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/demo/fleet" className="ghost-button">
                View fleet dashboard
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {metrics.map((metric) => (
                <div key={metric.label} className="panel rounded-lg p-4">
                  <p className="font-display text-2xl font-bold text-white">{metric.value}</p>
                  <p className="mt-1 text-xs text-white/50">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
          <HeroMockup />
        </section>

        <section className="container-shell py-12">
          <SectionHeading
            kicker="Product suite"
            title="Built like a marketplace, presented like a premium mobility OS."
            body="Each module maps to the PRD and architecture blueprint so stakeholders can inspect the product scope without a backend."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="panel rounded-lg p-5 transition hover:border-gold-400/40 hover:bg-white/[0.065]">
                <service.icon className={cx("h-6 w-6", service.accent)} aria-hidden="true" />
                <h3 className="mt-5 font-display text-xl font-bold text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container-shell py-12">
          <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="panel rounded-lg p-6">
              <p className="eyebrow">Booking workflow</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white">From request to payout.</h2>
              <p className="mt-4 text-sm leading-6 text-white/60">
                The demo visualizes the dispatch flow from the blueprint: booking validation, price calculation,
                driver matching, tracking, wallet settlement, and analytics.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {workflowSteps.map((step, index) => (
                <div key={step.title} className="panel rounded-lg p-5">
                  <div className="flex items-center justify-between">
                    <step.icon className="h-5 w-5 text-gold-100" aria-hidden="true" />
                    <span className="text-xs font-bold text-white/30">0{index + 1}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/60">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container-shell py-12">
          <div className="panel grid gap-8 rounded-lg p-5 sm:p-7 lg:grid-cols-[1fr_0.9fr] lg:p-10">
            <div>
              <p className="eyebrow">Reference direction</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white">Mobile-first luxury, readable dashboards.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/60">
                Visual references in the workspace were used as direction: black vehicle photography, gold action
                surfaces, rounded app frames, bottom navigation, and compact dashboard cards.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/demo/driver" className="ghost-button">Driver demo</Link>
                <Link href="/demo/admin" className="ghost-button">Admin demo</Link>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {["/assets/references/onboarding-gold.png", "/assets/references/ride-order-gold.png", "/assets/references/porsche-dark-mobile.webp"].map((src, index) => (
                <div key={src} className={cx("relative overflow-hidden rounded-lg border border-white/10 bg-white/5", index === 1 && "mt-8", index === 2 && "mt-4")}>
                  <Image src={src} alt="Gold Lion reference mobile UI" width={320} height={520} className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}

function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div className="absolute -inset-5 rounded-[2rem] border border-gold-400/10 bg-gold-400/5 blur-2xl" />
      <div className="relative grid gap-4 sm:grid-cols-[0.82fr_1fr]">
        <PhoneFrame className="hidden self-end sm:block">
          <PassengerHome compact />
        </PhoneFrame>
        <div className="space-y-4">
          <MapCard />
          <PhoneFrame>
            <BookingCard compact />
          </PhoneFrame>
        </div>
      </div>
    </div>
  );
}

function SectionHeading({ kicker, title, body }: { kicker: string; title: string; body: string }) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow">{kicker}</p>
      <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-sm leading-6 text-white/60 sm:text-base sm:leading-7">{body}</p>
    </div>
  );
}

function PhoneFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cx("rounded-[2rem] border border-white/[0.12] bg-black p-2 shadow-panel", className)}>
      <div className="min-h-[33rem] overflow-hidden rounded-[1.55rem] bg-[#0d0d13]">{children}</div>
    </div>
  );
}

function MapCard() {
  return (
    <div className="panel map-grid relative min-h-64 overflow-hidden rounded-lg p-5">
      <div className="absolute left-6 top-6 rounded-full bg-gold-400 px-3 py-1 text-xs font-bold text-ink">Pickup</div>
      <div className="absolute bottom-8 right-8 rounded-full bg-signal-green px-3 py-1 text-xs font-bold text-ink">Driver 4 min</div>
      <div className="driver-marker absolute left-20 top-24 grid h-11 w-11 place-items-center rounded-full bg-gold-line text-ink shadow-gold">
        <Car size={19} aria-hidden="true" />
      </div>
      <div className="absolute bottom-5 left-5 rounded-lg border border-white/10 bg-black/50 p-4 backdrop-blur">
        <p className="text-xs text-white/50">Live dispatch</p>
        <p className="font-display text-2xl font-bold text-white">1,284 drivers</p>
      </div>
    </div>
  );
}

export function PublicContentPage({ slug }: { slug: PublicSlug }) {
  const page = publicPages[slug];

  return (
    <SiteShell>
      <main className="container-shell py-12">
        <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="panel rounded-lg p-6 sm:p-8">
            <p className="eyebrow">{page.kicker}</p>
            <h1 className="mt-4 font-display text-4xl font-black leading-tight text-white sm:text-5xl">{page.title}</h1>
            <p className="mt-5 text-base leading-8 text-white/60">{page.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/demo/passenger" className="gold-button">Open product demo</Link>
              <Link href="/contact" className="ghost-button">Discuss partnership</Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {page.highlights.map((item) => (
              <div key={item} className="panel rounded-lg p-5">
                <Check className="h-5 w-5 text-gold-100" aria-hidden="true" />
                <p className="mt-4 font-semibold text-white">{item}</p>
              </div>
            ))}
          </div>
        </section>
        {slug === "contact" ? <ContactMock /> : <PublicFeatureBand />}
      </main>
    </SiteShell>
  );
}

function PublicFeatureBand() {
  return (
    <section className="mt-10 grid gap-4 lg:grid-cols-4">
      {dashboardStats.map((stat) => (
        <div key={stat.label} className="panel rounded-lg p-5">
          <stat.icon className="h-5 w-5 text-gold-100" aria-hidden="true" />
          <p className="mt-4 font-display text-3xl font-bold text-white">{stat.value}</p>
          <p className="mt-1 text-sm text-white/50">{stat.label}</p>
        </div>
      ))}
    </section>
  );
}

function ContactMock() {
  return (
    <section className="mt-10 panel rounded-lg p-6">
      <div className="grid gap-4 md:grid-cols-2">
        {["Full name", "Company", "Email", "Interest"].map((label) => (
          <label key={label} className="text-sm font-semibold text-white/70">
            {label}
            <input
              className="mt-2 min-h-12 w-full rounded-lg border border-white/10 bg-black/30 px-4 text-white outline-none transition placeholder:text-white/30 focus:border-gold-400"
              placeholder={label === "Interest" ? "Fleet, corporate, investor..." : label}
            />
          </label>
        ))}
      </div>
      <button className="gold-button mt-5" type="button">Submit static inquiry</button>
    </section>
  );
}

export function DemoPage({ portal, screen }: { portal: string; screen?: string }) {
  if (portal === "passenger") {
    return (
      <DemoShell title="Passenger app demo" tabs={passengerTabs}>
        {screen === "booking" ? <BookingScreen /> : screen === "tracking" ? <TrackingScreen /> : screen === "wallet" ? <WalletScreen /> : screen === "membership" ? <MembershipScreen /> : screen === "activity" ? <ActivityScreen /> : <PassengerHome />}
      </DemoShell>
    );
  }

  if (portal === "driver") {
    return (
      <DemoShell title="Driver app demo" tabs={driverTabs}>
        {screen === "request" ? <DriverRequest /> : screen === "earnings" ? <DriverEarnings /> : <DriverDashboard />}
      </DemoShell>
    );
  }

  if (portal === "fleet") {
    return (
      <DemoShell title="Fleet partner dashboard">
        <FleetDashboard />
      </DemoShell>
    );
  }

  return (
    <DemoShell title="Admin dashboard">
      <AdminDashboard />
    </DemoShell>
  );
}

function DemoShell({ title, tabs, children }: { title: string; tabs?: Array<{ href: string; label: string }>; children: React.ReactNode }) {
  return (
    <SiteShell>
      <main className="container-shell py-8">
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow">Frontend only</p>
            <h1 className="mt-2 font-display text-3xl font-black text-white">{title}</h1>
          </div>
          {tabs ? (
            <div className="flex gap-2 overflow-x-auto rounded-full border border-white/10 bg-white/[0.045] p-1">
              {tabs.map((tab) => (
                <Link key={tab.href} href={tab.href} className="whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-white/60 transition hover:bg-gold-400/[0.15] hover:text-white">
                  {tab.label}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
        {children}
      </main>
    </SiteShell>
  );
}

function AppTopBar({ title = "Gold Lion" }: { title?: string }) {
  return (
    <div className="flex items-center justify-between p-4">
      <div>
        <p className="text-xs text-white/40">9:41</p>
        <h2 className="font-display text-xl font-bold text-white">{title}</h2>
      </div>
      <div className="flex gap-2">
        <button className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white" aria-label="Filters">
          <SlidersHorizontal size={17} aria-hidden="true" />
        </button>
        <button className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white" aria-label="Notifications">
          <Bell size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function PassengerHome({ compact = false }: { compact?: boolean }) {
  return (
    <div className={cx("mx-auto grid gap-5", compact ? "p-4" : "grid gap-6 lg:grid-cols-[24rem_1fr]")}>
      <div className={cx(!compact && "panel rounded-lg p-3")}>
        <div className={cx("overflow-hidden bg-[#0d0d13]", compact ? "" : "rounded-[1.55rem]")}>
          <AppTopBar title="Where today?" />
          <div className="px-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
              <LocationRow label="Pickup" value="10 Rytlett Rd, White City" />
              <div className="my-3 h-px bg-white/10" />
              <LocationRow label="Destination" value="Airport Terminal 3" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {services.slice(0, 4).map((service) => (
                <Link key={service.title} href="/demo/passenger/booking" className="rounded-lg border border-white/10 bg-white/[0.05] p-3 transition hover:border-gold-400/40">
                  <service.icon className="h-5 w-5 text-gold-100" aria-hidden="true" />
                  <p className="mt-3 text-xs font-bold text-white">{service.title.replace("GOLD ", "")}</p>
                </Link>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-gold-line p-4 text-ink">
              <p className="text-xs font-bold uppercase">Airport priority</p>
              <p className="mt-1 text-sm font-bold">Book now and get lounge pickup guidance.</p>
            </div>
          </div>
          <BottomNav />
        </div>
      </div>
      {!compact ? (
        <div className="grid gap-5">
          <MapCard />
          <div className="grid gap-4 md:grid-cols-3">
            {dashboardStats.slice(0, 3).map((stat) => (
              <div key={stat.label} className="panel rounded-lg p-5">
                <stat.icon className="h-5 w-5 text-gold-100" aria-hidden="true" />
                <p className="mt-4 font-display text-2xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-white/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function LocationRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-1 grid h-7 w-7 place-items-center rounded-full bg-gold-400/[0.15] text-gold-100">
        <MapPin size={14} aria-hidden="true" />
      </span>
      <span>
        <span className="block text-xs text-white/40">{label}</span>
        <span className="block text-sm font-semibold text-white">{value}</span>
      </span>
    </div>
  );
}

function BottomNav() {
  return (
    <div className="mt-5 grid grid-cols-4 gap-1 border-t border-white/10 p-3">
      {[Car, Clock3, Wallet, ShieldCheck].map((Icon, index) => (
        <button key={index} className="grid min-h-11 place-items-center rounded-full text-white/60 hover:bg-white/10" aria-label={`Navigation item ${index + 1}`}>
          <Icon size={18} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

function BookingCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className={cx("p-4", compact ? "" : "panel rounded-lg")}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-white/50">Estimated fare</p>
          <p className="font-display text-3xl font-bold text-white">$42</p>
        </div>
        <span className="rounded-full bg-signal-green/[0.15] px-3 py-1 text-xs font-bold text-signal-green">ETA 6 min</span>
      </div>
      <div className="mt-4 space-y-2">
        {vehicleOptions.slice(0, compact ? 2 : 4).map((option) => (
          <div key={option.name} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.05] p-3">
            <div>
              <p className="text-sm font-bold text-white">{option.name}</p>
              <p className="text-xs text-white/40">{option.meta}</p>
            </div>
            <p className="font-bold text-gold-100">{formatCurrency(option.fare)}</p>
          </div>
        ))}
      </div>
      <Link href="/demo/passenger/tracking" className="gold-button mt-4 w-full">
        Book now
      </Link>
    </div>
  );
}

function BookingScreen() {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
      <BookingCard />
      <div className="panel rounded-lg p-5">
        <p className="eyebrow">Vehicle options</p>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {vehicleOptions.map((option) => (
            <div key={option.name} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-white">{option.name}</h3>
                <Car className="text-gold-100" aria-hidden="true" />
              </div>
              <p className="mt-2 text-sm text-white/50">{option.meta}</p>
              <div className="mt-5 flex items-center justify-between text-sm">
                <span className="text-white/50">{option.eta}</span>
                <span className="font-bold text-gold-100">{formatCurrency(option.fare)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TrackingScreen() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
      <MapCard />
      <div className="panel rounded-lg p-5">
        <p className="eyebrow">Driver approaching</p>
        <div className="mt-5 flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-gold-line font-display text-xl font-black text-ink">RP</div>
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Raka Putra</h2>
            <p className="mt-1 flex items-center gap-1 text-sm text-white/50"><Star size={15} className="text-gold-100" aria-hidden="true" /> 4.9 rating - Toyota Alphard B 1207 GL</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          <button className="ghost-button px-3"><Phone size={16} aria-hidden="true" /> Call</button>
          <button className="ghost-button px-3"><MessageCircle size={16} aria-hidden="true" /> Chat</button>
          <button className="ghost-button border-signal-red/40 bg-signal-red/10 px-3 text-signal-red"><ShieldAlert size={16} aria-hidden="true" /> SOS</button>
        </div>
      </div>
    </div>
  );
}

function WalletScreen() {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="rounded-lg bg-gold-line p-6 text-ink shadow-gold">
        <p className="text-sm font-bold uppercase">Gold Wallet balance</p>
        <p className="mt-4 font-display text-5xl font-black">$1,284</p>
        <div className="mt-6 grid grid-cols-3 gap-2">
          {["Top up", "Transfer", "Rewards"].map((item) => (
            <button key={item} className="min-h-11 rounded-full bg-black/10 px-3 text-sm font-bold">{item}</button>
          ))}
        </div>
      </div>
      <div className="panel rounded-lg p-5">
        <h2 className="font-display text-2xl font-bold text-white">Transactions</h2>
        <div className="mt-4 space-y-3">
          {transactions.map((item) => (
            <div key={item.title} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.045] p-4">
              <div>
                <p className="font-semibold text-white">{item.title}</p>
                <p className="text-sm text-white/40">{item.meta}</p>
              </div>
              <p className="font-bold text-gold-100">{item.amount}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MembershipScreen() {
  return (
    <div className="panel rounded-lg p-6">
      <p className="eyebrow">Gold VIP</p>
      <div className="mt-4 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="font-display text-4xl font-black text-white">Priority mobility, executive drivers, airport benefits.</h2>
          <p className="mt-4 text-white/60">A frontend membership mockup for monthly subscription and premium service positioning.</p>
          <button className="gold-button mt-6">Subscribe $29/mo</button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {["Priority booking", "Executive driver", "Airport concierge", "Premium support"].map((item) => (
            <div key={item} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
              <Check className="h-5 w-5 text-gold-100" aria-hidden="true" />
              <p className="mt-4 font-semibold text-white">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ActivityScreen() {
  return (
    <div className="panel rounded-lg p-5">
      <h2 className="font-display text-2xl font-bold text-white">Ride activity</h2>
      <div className="mt-4 space-y-3">
        {["Airport transfer completed", "Business sedan scheduled", "VIP SUV cancelled by passenger"].map((item, index) => (
          <div key={item} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.045] p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-gold-100">{index + 1}</span>
              <div>
                <p className="font-semibold text-white">{item}</p>
                <p className="text-sm text-white/40">Mock receipt and rating flow ready</p>
              </div>
            </div>
            <ChevronRight className="text-white/30" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}

function DriverDashboard() {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="panel rounded-lg p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="eyebrow">Driver status</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white">Online</h2>
          </div>
          <span className="rounded-full bg-signal-green/[0.15] px-4 py-2 text-sm font-bold text-signal-green">Receiving trips</span>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {dashboardStats.slice(0, 2).map((stat) => (
            <div key={stat.label} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
              <stat.icon className="h-5 w-5 text-gold-100" aria-hidden="true" />
              <p className="mt-4 font-display text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-white/50">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
      <MapCard />
    </div>
  );
}

function DriverRequest() {
  return (
    <div className="mx-auto max-w-2xl panel rounded-lg p-6">
      <p className="eyebrow">Incoming request</p>
      <h2 className="mt-3 font-display text-3xl font-bold text-white">Sarah Wijaya needs an airport transfer.</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {["2.4 km pickup", "$42 fare", "18 min trip"].map((item) => (
          <div key={item} className="rounded-lg border border-white/10 bg-white/[0.045] p-4 text-center font-bold text-white">{item}</div>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button className="ghost-button border-signal-red/40 text-signal-red"><X size={16} aria-hidden="true" /> Reject</button>
        <button className="gold-button"><Check size={16} aria-hidden="true" /> Accept</button>
      </div>
    </div>
  );
}

function DriverEarnings() {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="panel rounded-lg p-5">
        <p className="eyebrow">Earnings</p>
        <p className="mt-4 font-display text-5xl font-black text-white">$2,184</p>
        <p className="mt-2 text-sm text-white/50">Weekly earnings plus bonus incentive.</p>
      </div>
      <BarChartMock />
    </div>
  );
}

function BarChartMock() {
  const bars = [42, 76, 54, 88, 63, 92, 70];
  return (
    <div className="panel rounded-lg p-5">
      <h3 className="font-display text-xl font-bold text-white">Weekly rides</h3>
      <div className="mt-6 flex h-64 items-end gap-3">
        {bars.map((height, index) => (
          <div key={index} className="flex flex-1 flex-col items-center gap-2">
            <div className="w-full rounded-t-lg bg-gold-line" style={{ height: `${height}%` }} />
            <span className="text-xs text-white/40">D{index + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FleetDashboard() {
  return (
    <div className="grid gap-5">
      <div className="grid gap-4 md:grid-cols-4">
        {dashboardStats.map((stat) => (
          <div key={stat.label} className="panel rounded-lg p-5">
            <stat.icon className="h-5 w-5 text-gold-100" aria-hidden="true" />
            <p className="mt-4 font-display text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-sm text-white/50">{stat.label}</p>
          </div>
        ))}
      </div>
      <div className="panel overflow-hidden rounded-lg">
        <div className="grid grid-cols-4 border-b border-white/10 p-4 text-xs font-bold uppercase text-white/40">
          <span>Vehicle</span>
          <span>Driver</span>
          <span>Status</span>
          <span>Revenue</span>
        </div>
        {fleetVehicles.map((vehicle) => (
          <div key={vehicle.plate} className="grid grid-cols-4 border-b border-white/10 p-4 text-sm text-white/70 last:border-b-0">
            <span className="font-semibold text-white">{vehicle.model}<br /><span className="text-xs text-white/40">{vehicle.plate}</span></span>
            <span>{vehicle.driver}</span>
            <span className={vehicle.status === "Active" ? "text-signal-green" : "text-gold-100"}>{vehicle.status}</span>
            <span className="font-bold text-white">{vehicle.revenue}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminDashboard() {
  return (
    <div className="grid gap-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {adminModules.map((module) => (
          <div key={module.title} className="panel rounded-lg p-5">
            <module.icon className="h-5 w-5 text-gold-100" aria-hidden="true" />
            <p className="mt-4 text-sm text-white/50">{module.title}</p>
            <p className="mt-1 font-display text-2xl font-bold text-white">{module.value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_0.85fr]">
        <BarChartMock />
        <div className="panel rounded-lg p-5">
          <h3 className="font-display text-xl font-bold text-white">Risk monitor</h3>
          <div className="mt-5 space-y-3">
            {["Fake booking cluster", "Payment settlement delay", "Driver verification surge"].map((item, index) => (
              <div key={item} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.045] p-4">
                <span className="font-semibold text-white">{item}</span>
                <span className={index === 0 ? "text-signal-red" : "text-gold-100"}>{index === 0 ? "High" : "Watch"}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
