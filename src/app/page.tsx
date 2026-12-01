"use client";

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  CreditCard,
  Database,
  GraduationCap,
  Headphones,
  HeartPulse,
  Menu,
  MessageCircle,
  Mic,
  Phone,
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  Plane,
  Play,
  Radio,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
  X,
  Zap,
  CarFront,
  Home as HomeIcon,
} from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";

const navigation = [
  {
    label: "Product",
    items: [
      { title: "AI voice agents", detail: "Conversations that feel natural", href: "#product", icon: Bot },
      { title: "Campaigns", detail: "Make every call count", href: "#features", icon: Radio },
      { title: "Conversation intelligence", detail: "Turn calls into clarity", href: "#showcase", icon: MessageCircle },
    ],
  },
  {
    label: "Solutions",
    items: [
      { title: "Lead qualification", detail: "Find the right opportunities", href: "#industries", icon: TrendingUp },
      { title: "Customer support", detail: "Always-on customer care", href: "#industries", icon: Headphones },
      { title: "Appointment workflows", detail: "Keep every schedule moving", href: "#how-it-works", icon: CalendarCheck },
    ],
  },
  {
    label: "Industries",
    items: [
      { title: "Real estate", detail: "From inquiry to site visit", href: "#industries", icon: HomeIcon },
      { title: "Healthcare", detail: "Thoughtful patient follow-ups", href: "#industries", icon: HeartPulse },
      { title: "View all industries", detail: "Explore tailored workflows", href: "#industries", icon: BriefcaseBusiness },
    ],
  },
];

const pageSections = [
  { id: "hero", label: "Overview" },
  { id: "platform", label: "Platform" },
  { id: "features", label: "Features" },
  { id: "how-it-works", label: "How it works" },
  { id: "showcase", label: "Product preview" },
  { id: "industries", label: "Industries" },
  { id: "product", label: "AI conversations" },
  { id: "why", label: "Why Relay" },
  { id: "pricing", label: "Pricing" },
  { id: "resources", label: "Customer stories" },
  { id: "faq", label: "FAQs" },
  { id: "contact", label: "Get started" },
];

type SignalMode = "listen" | "understand" | "respond";

const signalModes: Record<SignalMode, { label: string; title: string; description: string }> = {
  listen: {
    label: "LISTENING",
    title: "Catch the meaning between the words.",
    description: "A conversation starts with attention. Move across the signal, or switch modes to see how Relay responds.",
  },
  understand: {
    label: "UNDERSTANDING",
    title: "Context turns words into intent.",
    description: "Intent, sentiment, and timing become part of the conversation—not another box to fill in later.",
  },
  respond: {
    label: "RESPONDING",
    title: "The next step feels natural.",
    description: "From a useful answer to a booked appointment, every response is connected to what happens next.",
  },
};

const features = [
  {
    number: "01",
    icon: AudioLines,
    title: "Realistic AI voice agents",
    description: "Natural-sounding conversations with human-like voices, multilingual support, and personalities that fit your brand.",
    tag: "Made to sound human",
  },
  {
    number: "02",
    icon: PhoneCall,
    title: "Inbound & outbound calling",
    description: "Answer customer questions and reach out to prospects with one coordinated calling workforce.",
    tag: "Every direction",
  },
  {
    number: "03",
    icon: Radio,
    title: "Bulk calling campaigns",
    description: "Import contact lists, set your calling rules, and manage campaigns of any size from one place.",
    tag: "Ready to scale",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Conversation intelligence",
    description: "Understand intent, sentiment, objections, and outcomes without listening to every call.",
    tag: "Clarity from every call",
  },
  {
    number: "05",
    icon: Headphones,
    title: "Real-time call monitoring",
    description: "See active calls, campaign progress, and agent performance as conversations happen.",
    tag: "Always in view",
  },
  {
    number: "06",
    icon: Workflow,
    title: "Automated follow-ups",
    description: "Trigger reminders, callbacks, and next steps based on what happened in the conversation.",
    tag: "The next step, handled",
  },
  {
    number: "07",
    icon: Database,
    title: "Knowledge base integration",
    description: "Ground every response in your business documents, FAQs, and website content.",
    tag: "Your knowledge, on call",
  },
  {
    number: "08",
    icon: BarChart3,
    title: "Analytics & reporting",
    description: "Track connections, conversions, call duration, and campaign performance in one clear view.",
    tag: "Built for better decisions",
  },
  {
    number: "09",
    icon: Zap,
    title: "CRM & tool integrations",
    description: "Connect your calling workflows to the tools and systems your team already uses.",
    tag: "Fits your workflow",
  },
];

const steps = [
  {
    number: "01",
    icon: Bot,
    title: "Create your AI agent",
    description: "Set a voice, language, personality, and the instructions that make it yours.",
  },
  {
    number: "02",
    icon: Users,
    title: "Upload your contacts",
    description: "Bring in customer or prospect lists and keep your audience organized.",
  },
  {
    number: "03",
    icon: PhoneOutgoing,
    title: "Launch your campaign",
    description: "Choose schedules, calling rules, and the right workflow for your goals.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Track & optimize",
    description: "Review transcripts, insights, and outcomes to make every campaign better.",
  },
];

const industries = [
  {
    icon: HomeIcon,
    number: "01",
    name: "Real estate",
    description: "Qualify new leads, answer property inquiries, and schedule site visits.",
  },
  {
    icon: GraduationCap,
    number: "02",
    name: "Education",
    description: "Respond to admission inquiries, follow up with students, and send enrollment reminders.",
  },
  {
    icon: ShoppingBag,
    number: "03",
    name: "E-commerce",
    description: "Share order updates, confirm deliveries, and gather customer feedback.",
  },
  {
    icon: HeartPulse,
    number: "04",
    name: "Healthcare",
    description: "Send appointment reminders and thoughtful patient follow-ups.",
  },
  {
    icon: CreditCard,
    number: "05",
    name: "Financial services",
    description: "Support customer notifications, payment reminders, and service follow-ups.",
    note: "Subject to applicable regulations.",
  },
  {
    icon: Plane,
    number: "06",
    name: "Travel & hospitality",
    description: "Handle booking confirmations, guest inquiries, and reservation assistance.",
  },
  {
    icon: CarFront,
    number: "07",
    name: "Automotive",
    description: "Schedule test drives, send service reminders, and follow up on leads.",
  },
];

const plans = [
  {
    name: "Starter",
    description: "For individuals and small teams getting started.",
    features: [
      "Basic AI voice agents",
      "Campaign management",
      "Call history & transcripts",
      "Basic analytics",
    ],
  },
  {
    name: "Growth",
    description: "For growing businesses ready to do more.",
    features: [
      "Multiple AI agents",
      "Advanced campaign management",
      "Conversation intelligence",
      "Integrations & advanced analytics",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    description: "For large-scale, complex operations.",
    features: [
      "Custom calling capacity",
      "Advanced integrations",
      "Team management",
      "Dedicated support & custom workflows",
    ],
  },
];

const faqs = [
  {
    question: "What is an AI voice calling agent?",
    answer: "An AI voice agent is software that can understand spoken conversation and respond naturally over the phone. You configure its voice, instructions, and knowledge so it can help with specific business workflows.",
  },
  {
    question: "Can AI agents make and receive calls?",
    answer: "Yes. Agents can be configured for inbound customer conversations, outbound campaigns, or both, depending on your use case and calling setup.",
  },
  {
    question: "Can I create multiple AI agents?",
    answer: "Yes. You can create agents for different teams, workflows, languages, or customer experiences. Plan availability may vary.",
  },
  {
    question: "Does the platform support multiple languages?",
    answer: "Multilingual voices and conversations are supported. Available languages and voice options can vary by configuration.",
  },
  {
    question: "Can I upload bulk contact lists?",
    answer: "Yes. You can import contact lists to organize and launch outbound campaigns. Make sure your contact data and outreach follow applicable consent and calling rules.",
  },
  {
    question: "Can I access call recordings and transcripts?",
    answer: "Call recordings, transcripts, and conversation summaries can be made available to help your team review outcomes, subject to your configuration and applicable consent requirements.",
  },
  {
    question: "Can I integrate with my CRM?",
    answer: "The platform is designed to connect calling workflows with CRMs and other business tools. Contact us to discuss the integrations available for your setup.",
  },
  {
    question: "How does usage-based pricing work?",
    answer: "Plans can be configured around your team and calling needs. Calling usage may be billed separately; contact sales for a quote based on your expected volume.",
  },
  {
    question: "How is customer data protected?",
    answer: "Security and privacy requirements depend on your use case and configuration. Contact our team to discuss data handling, retention, and safeguards before you deploy.",
  },
];

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand${light ? " brand-light" : ""}`} href="#top" aria-label="relay home">
      <span className="brand-symbol" aria-hidden="true">
        <AudioLines size={21} strokeWidth={2.5} />
      </span>
      <span>relay<span className="brand-period">.</span></span>
    </a>
  );
}

function VoiceprintBand() {
  const [signalMode, setSignalMode] = useState<SignalMode>("listen");
  const signalBars = Array.from({ length: 65 }, (_, index) => {
    const envelope = Math.pow(Math.sin((Math.PI * index) / 64), 0.7);
    const variation = (Math.sin(index * 1.73) + Math.cos(index * 0.57) + 2) / 4;
    return {
      height: 7 + envelope * (10 + variation * 25),
      peak: 0.45 + variation * 1.05,
      delay: `${-((index % 13) * 0.09)}s`,
    };
  });
  const currentSignal = signalModes[signalMode];

  return (
    <section className="signal-section" aria-label="Interactive voiceprint">
      <div className="section-container signal-layout">
        <div className="signal-copy">
          <span className="section-index">A CONVERSATION, DECODED / 001</span>
          <h2>Hear the signal<br /><span>behind every call.</span></h2>
          <p>Voice is more than sound. It carries intent, context, and the moment to act.</p>
        </div>
        <div className="signal-console" data-mode={signalMode}>
          <div className="signal-console-head">
            <span><i /> RELAY VOICEPRINT</span>
            <span>LIVE SIGNAL / {currentSignal.label}</span>
          </div>
          <div
            className="signal-stage"
            aria-hidden="true"
            onPointerMove={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect();
              const position = ((event.clientX - bounds.left) / bounds.width) * 100;
              event.currentTarget.style.setProperty("--pointer-x", `${position}%`);
            }}
            onPointerLeave={(event) => event.currentTarget.style.setProperty("--pointer-x", "50%")}
          >
            <div className="signal-centerline" />
            <div className="signal-spectrum">
              {signalBars.map((bar, index) => (
                <i
                  key={index}
                  className="signal-bar"
                  style={{
                    "--bar-height": `${bar.height.toFixed(2)}px`,
                    "--bar-peak": bar.peak.toFixed(3),
                    "--bar-delay": bar.delay,
                  } as CSSProperties}
                />
              ))}
            </div>
            <span className="signal-stage-hint">MOVE TO TUNE THE SIGNAL</span>
          </div>
          <div className="signal-console-bottom">
            <p key={signalMode}>{currentSignal.title}</p>
            <div className="signal-mode-controls" role="group" aria-label="Voiceprint mode">
              {(["listen", "understand", "respond"] as const).map((mode, index) => (
                <button
                  key={mode}
                  type="button"
                  className={signalMode === mode ? "signal-mode-button signal-mode-active" : "signal-mode-button"}
                  aria-pressed={signalMode === mode}
                  onClick={() => setSignalMode(mode)}
                >
                  <span>0{index + 1}</span>{signalModes[mode].label}
                </button>
              ))}
            </div>
          </div>
          <p className="signal-description" key={`description-${signalMode}`}>{currentSignal.description}</p>
        </div>
        <div className="signal-capabilities" aria-label="Conversation capabilities">
          <span>VOICE</span><i /><span>INTENT</span><i /><span>CONTEXT</span><i /><span>ACTION</span>
          <span className="signal-capability-note"><AudioLines size={13} /> A living signal, not a static script</span>
        </div>
      </div>
    </section>
  );
}

function ProductPreview() {
  return (
    <div className="product-preview" aria-label="Illustrative live call product preview">
      <div className="preview-orbit orbit-one" />
      <div className="preview-orbit orbit-two" />
      <div className="preview-card preview-call-card">
        <div className="call-card-top">
          <div className="call-label"><span className="status-dot" /> LIVE CALL</div>
          <span className="call-time"><Clock3 size={12} /> 02:48</span>
        </div>
        <div className="call-agent">
          <div className="agent-avatar"><AudioLines size={22} /></div>
          <div>
            <strong>Alex Morgan</strong>
            <span>AI voice agent · Real estate</span>
          </div>
          <span className="call-wave"><i /><i /><i /><i /><i /><i /><i /></span>
        </div>
        <div className="transcript">
          <div className="transcript-line">
            <span className="speaker">ALEX</span>
            <p>Hi Jamie! I can help you find a time to see the property.</p>
          </div>
          <div className="transcript-line transcript-customer">
            <span className="speaker">JAMIE</span>
            <p>Saturday morning would be great. Is 10 still available?</p>
          </div>
          <div className="transcript-line">
            <span className="speaker">ALEX</span>
            <p>Absolutely. I’ve reserved 10 AM for you. <span className="typing-cursor" /></p>
          </div>
        </div>
        <div className="call-card-footer">
          <span><Mic size={13} /> Live transcription</span>
          <span className="secure-label"><ShieldCheck size={13} /> Encrypted</span>
        </div>
      </div>
      <div className="preview-card insight-card">
        <div className="insight-heading"><span className="insight-icon"><Sparkles size={14} /></span> Conversation insight</div>
        <p>Site visit scheduled</p>
        <div className="insight-tags"><span>High intent</span><span>Saturday · 10:00 AM</span></div>
        <div className="insight-progress"><span /></div>
        <div className="insight-meta"><span>Appointment confirmed</span><Check size={13} /></div>
      </div>
      <div className="preview-card activity-card">
        <span className="activity-icon"><PhoneIncoming size={16} /></span>
        <div><strong>12 agents active</strong><span>Across 3 campaigns</span></div>
        <span className="activity-pulse" />
      </div>
      <div className="preview-caption"><span className="caption-line" /> A better kind of conversation</div>
    </div>
  );
}

function AnalyticsPreview() {
  const bars = [26, 42, 34, 57, 48, 69, 54, 74, 62, 88, 72, 96, 68, 84, 100, 79, 91, 73, 86, 62, 81, 55, 74, 89];
  return (
    <div className="analytics-window" aria-label="Illustrative campaign analytics dashboard">
      <div className="window-topbar">
        <span className="window-dots"><i /><i /><i /></span>
        <span className="window-url"><span className="mini-lock">●</span> app.relay.ai / campaigns</span>
        <span className="window-avatar">AM</span>
      </div>
      <div className="dashboard-body">
        <aside className="dashboard-sidebar">
          <div className="mini-brand"><AudioLines size={16} /> relay</div>
          <span className="sidebar-caption">WORKSPACE</span>
          <div className="sidebar-link active"><BarChart3 size={14} /> Overview</div>
          <div className="sidebar-link"><Bot size={14} /> AI agents</div>
          <div className="sidebar-link"><PhoneCall size={14} /> Campaigns</div>
          <div className="sidebar-link"><MessageCircle size={14} /> Conversations</div>
          <div className="sidebar-link"><Users size={14} /> Contacts</div>
          <div className="sidebar-bottom"><span className="sidebar-user">AM</span> Alex Morgan <ChevronDown size={12} /></div>
        </aside>
        <div className="dashboard-main">
          <div className="dashboard-heading">
            <div><span className="dashboard-eyebrow">MONDAY, OCTOBER 21</span><h3>Campaign overview<span>.</span></h3></div>
            <button type="button" className="range-button">Last 7 days <ChevronDown size={12} /></button>
          </div>
          <div className="metric-grid">
            <div className="metric-card"><span>Calls made</span><strong>2,481</strong><small><span className="metric-up">↗ 12.8%</span> vs last week</small></div>
            <div className="metric-card"><span>Conversations</span><strong>1,906</strong><small><span className="metric-up">↗ 8.2%</span> vs last week</small></div>
            <div className="metric-card"><span>Appointments</span><strong>284</strong><small><span className="metric-up">↗ 16.4%</span> vs last week</small></div>
          </div>
          <div className="chart-card">
            <div className="chart-header"><div><strong>Call activity</strong><span>Calls throughout the week</span></div><div className="chart-legend"><i /> Outbound <i /> Connected</div></div>
            <div className="chart-body">
              <div className="chart-y-labels"><span>1k</span><span>750</span><span>500</span><span>250</span><span>0</span></div>
              <div className="chart-plot">
                <div className="chart-gridlines"><i /><i /><i /><i /><i /></div>
                <div className="chart-bars">{bars.map((height, index) => <span className={index % 2 ? "bar-connected" : ""} key={index} style={{ height: `${height}%` }} />)}</div>
              </div>
            </div>
            <div className="chart-x-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TranscriptPreview() {
  return (
    <div className="transcript-window">
      <div className="transcript-window-head">
        <div><span className="live-tag"><i /> COMPLETED CALL</span><h3>Conversation details</h3></div>
        <span className="transcript-duration"><Clock3 size={13} /> 04:32</span>
      </div>
      <div className="contact-strip">
        <div className="contact-avatar">JD</div>
        <div><strong>Jamie Davis</strong><span>Inbound · Property inquiry</span></div>
        <span className="sentiment-pill"><Sparkles size={12} /> Positive</span>
      </div>
      <div className="transcript-convo">
        <div className="convo-message agent-message"><span className="convo-avatar"><AudioLines size={14} /></span><div><span>RELAY AGENT <small>10:42 AM</small></span><p>Thanks for calling. I’d be happy to tell you more about the Oak Street property.</p></div></div>
        <div className="convo-message customer-message"><span className="convo-avatar">JD</span><div><span>JAMIE DAVIS <small>10:42 AM</small></span><p>Could you tell me a little about the neighborhood and arrange a viewing?</p></div></div>
        <div className="convo-message agent-message"><span className="convo-avatar"><AudioLines size={14} /></span><div><span>RELAY AGENT <small>10:43 AM</small></span><p>Of course. I’ve shared the nearby amenities and booked your visit for Saturday at 10.</p></div></div>
      </div>
      <div className="summary-box">
        <div><Sparkles size={14} /><strong>AI summary</strong></div>
        <p>Interested in Oak Street. Asked about the neighborhood; property viewing booked for Saturday at 10 AM.</p>
        <div className="summary-tags"><span>Viewing booked</span><span>High intent</span><span>Follow-up: none</span></div>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [annual, setAnnual] = useState(false);
  const [activeShowcase, setActiveShowcase] = useState("Overview");
  const [callPlaying, setCallPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top))[0];
        if (current) setActiveSection(current.target.id);
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((section) => sectionObserver.observe(section));
    return () => {
      observer.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const closeNav = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  return (
    <main id="top">
      <header className="site-header">
        <div className="nav-wrap">
          <BrandMark />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((menu) => (
              <div className="nav-dropdown" key={menu.label}>
                <button
                  type="button"
                  className={`nav-link${activeMenu === menu.label ? " nav-link-active" : ""}`}
                  aria-expanded={activeMenu === menu.label}
                  onClick={() => setActiveMenu(activeMenu === menu.label ? null : menu.label)}
                >
                  {menu.label}<ChevronDown size={13} />
                </button>
                {activeMenu === menu.label && (
                  <div className="dropdown-panel">
                    {menu.items.map((item) => {
                      const Icon = item.icon;
                      return <a href={item.href} className="dropdown-item" key={item.title} onClick={closeNav}>
                        <span className="dropdown-icon"><Icon size={16} /></span>
                        <span><strong>{item.title}</strong><small>{item.detail}</small></span>
                        <ChevronRight className="dropdown-arrow" size={14} />
                      </a>;
                    })}
                  </div>
                )}
              </div>
            ))}
            <a href="#pricing" className="nav-link" onClick={closeNav}>Pricing</a>
            <a href="#resources" className="nav-link" onClick={closeNav}>Resources</a>
          </nav>
          <div className="nav-actions">
            <a className="nav-sales" href="mailto:hello@relay.ai?subject=Contact%20sales">Contact sales</a>
            <a className="nav-login" href="mailto:support@relay.ai?subject=Login%20help">Log in</a>
            <a className="button button-small button-orange" href="#contact">Get started <ArrowUpRight size={14} /></a>
          </div>
          <Button className="mobile-menu-toggle" variant="ghost" size="icon" type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </Button>
        </div>
        {mobileOpen && <div className="mobile-menu">
          {navigation.map((menu) => <div className="mobile-group" key={menu.label}>
            <span>{menu.label}</span>
            {menu.items.map((item) => <a href={item.href} key={item.title} onClick={closeNav}>{item.title}<ArrowUpRight size={13} /></a>)}
          </div>)}
          <a href="#pricing" onClick={closeNav}>Pricing <ArrowUpRight size={13} /></a>
          <a href="#resources" onClick={closeNav}>Resources <ArrowUpRight size={13} /></a>
          <a href="mailto:hello@relay.ai?subject=Contact%20sales" onClick={closeNav}>Contact sales <ArrowUpRight size={13} /></a>
          <a href="mailto:support@relay.ai?subject=Login%20help" onClick={closeNav}>Log in <ArrowUpRight size={13} /></a>
          <a className="mobile-cta" href="#contact" onClick={closeNav}>Get started <ArrowUpRight size={14} /></a>
        </div>}
      </header>

      <section id="hero" className="hero-section">
        <div className="hero-grid-pattern" aria-hidden="true" />
        <div className="hero-glow hero-glow-one" aria-hidden="true" />
        <div className="hero-glow hero-glow-two" aria-hidden="true" />
        <div className="hero-container">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow"><span className="eyebrow-spark"><Sparkles size={12} /></span> THE CALLING WORKFORCE, REIMAGINED</div>
            <h1>Meet your new<br />AI-powered <span>calling<br className="hero-mobile-break" /> workforce<span className="orange-period">.</span></span></h1>
            <p className="hero-description">Automate customer conversations with realistic AI voice agents that sound natural, understand context, and work around the clock. Scale your calling operations without scaling your team.</p>
            <div className="hero-actions">
              <a className="button button-orange" href="#contact">Start building for free <ArrowRight size={16} /></a>
              <a className="button button-ghost" href="mailto:hello@relay.ai?subject=Book%20a%20demo"><span className="play-button"><Play size={11} fill="currentColor" /></span> Book a demo</a>
            </div>
            <div className="hero-trust"><div className="trust-wave"><i /><i /><i /><i /><i /><i /><i /></div><span>Built for smarter customer conversations</span></div>
          </div>
          <div className="hero-art"><ProductPreview /></div>
        </div>
        <div className="hero-bottom">
          <span>ONE WORKFORCE. EVERY CONVERSATION.</span>
          <a href="#platform">SCROLL TO EXPLORE <ArrowDownRight size={15} /></a>
        </div>
      </section>

      <VoiceprintBand />

      <section id="platform" className="intro-section section-pad">
        <div className="section-container intro-layout">
          <div className="intro-label reveal"><span className="section-index">01 / THE PLATFORM</span><span className="intro-side-note">A new rhythm<br />for business.</span></div>
          <div className="intro-content reveal">
            <h2>Every call matters.<br /><span>Now, every call can scale.</span></h2>
            <div className="intro-text-row">
              <p>Relay gives your business a voice that is always ready to listen, understand, and take action. Not another dialer. A thoughtful calling workforce that moves your business forward.</p>
              <a className="text-link" href="#how-it-works">See how it works <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="intro-orb reveal"><div className="orb-ring orb-ring-a" /><div className="orb-ring orb-ring-b" /><div className="orb-core"><AudioLines size={39} /></div><span className="orb-dot orb-dot-one" /><span className="orb-dot orb-dot-two" /><span className="orb-dot orb-dot-three" /></div>
        </div>
      </section>

      <section id="features" className="features-section section-pad">
        <div className="section-container">
          <div className="section-heading feature-heading reveal">
            <div><span className="section-index">02 / YOUR CALLING TOOLKIT</span><h2>Everything you need to<br /><span>automate business conversations.</span></h2></div>
            <p>From the first hello to the final follow-up, the right tools are already in the room.</p>
          </div>
          <div className="feature-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return <article className="feature-card reveal" key={feature.number} style={{ transitionDelay: `${(index % 3) * 70}ms` }}>
                <div className="feature-card-top"><span className="feature-icon"><Icon size={19} strokeWidth={1.7} /></span><span className="feature-number">{feature.number}</span></div>
                <div className="feature-copy"><h3>{feature.title}</h3><p>{feature.description}</p></div>
                <div className="feature-card-bottom"><span>{feature.tag}</span><ArrowUpRight size={14} /></div>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="workflow-section section-pad">
        <div className="section-container">
          <div className="workflow-head reveal">
            <span className="section-index">03 / UP AND RUNNING</span>
            <h2>Four steps to a <span>fuller pipeline.</span></h2>
            <p>Simple to set up. Ready to make a difference from the very first call.</p>
          </div>
          <div className="workflow-grid">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return <article className="workflow-step reveal" key={step.number} style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="workflow-top"><span className="step-number">{step.number}</span>{index < steps.length - 1 && <span className="step-line"><i /></span>}</div>
                <div className="workflow-icon"><Icon size={19} strokeWidth={1.6} /></div>
                <h3>{step.title}</h3><p>{step.description}</p>
              </article>;
            })}
          </div>
          <div className="workflow-note reveal"><span><Zap size={14} /></span> Your AI workforce works around the clock, so your team doesn’t have to.</div>
        </div>
      </section>

      <section id="showcase" className="showcase-section section-pad">
        <div className="section-container">
          <div className="section-heading showcase-heading reveal">
            <div><span className="section-index">04 / A CLOSER LOOK</span><h2>One platform.<br /><span>A clearer picture.</span></h2></div>
            <div className="showcase-intro"><p>Bring your people, conversations, and insights together in one calm, connected workspace.</p><div className="showcase-tabs" role="tablist" aria-label="Product preview">
              {["Overview", "Conversations", "AI insights"].map((tab) => <button key={tab} type="button" role="tab" aria-selected={activeShowcase === tab} className={activeShowcase === tab ? "showcase-tab active" : "showcase-tab"} onClick={() => setActiveShowcase(tab)}>{tab}</button>)}
            </div></div>
          </div>
          <div className="showcase-stage reveal">
            <div className={`showcase-preview showcase-${activeShowcase.toLowerCase().replace(" ", "-")}`} role="tabpanel" aria-label={`${activeShowcase} product preview`}>
              {activeShowcase === "Overview" ? <AnalyticsPreview /> : activeShowcase === "Conversations" ? <TranscriptPreview /> : <div className="insights-dashboard">
                <div className="insights-header"><span className="section-index">CONVERSATION INTELLIGENCE</span><h3>Know what’s behind<br />every <em>hello.</em></h3><p>Relay brings the patterns in your conversations into focus, so the next move is always a little clearer.</p><a href="#features" className="text-link">Explore insights <ArrowUpRight size={14} /></a></div>
                <div className="insight-orbit-wrap"><div className="insight-orbit"><div className="orbit-center"><Sparkles size={22} /></div><span className="orbit-node node-intent"><TrendingUp size={15} /><small>Intent</small></span><span className="orbit-node node-sentiment"><MessageCircle size={15} /><small>Sentiment</small></span><span className="orbit-node node-outcome"><Check size={15} /><small>Outcome</small></span><span className="orbit-node node-followup"><Workflow size={15} /><small>Next step</small></span></div><span className="orbit-caption">Every call, more connected</span></div>
              </div>}
            </div>
            <div className="showcase-caption"><span><span className="caption-dot" /> PRODUCT PREVIEW</span><span>Illustrative interface · Final product may vary</span></div>
          </div>
          <div className="showcase-footnote reveal"><span><ShieldCheck size={14} /></span> Designed to bring every conversation into focus, with the controls your team needs.</div>
        </div>
      </section>

      <section id="industries" className="industries-section section-pad">
        <div className="section-container">
          <div className="section-heading industries-heading reveal">
            <div><span className="section-index">05 / MADE FOR YOUR WORLD</span><h2>Built for the way<br /><span>your business talks.</span></h2></div>
            <p>Every industry has its own rhythm. Give every conversation a voice that knows it.</p>
          </div>
          <div className="industry-grid">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return <a href="mailto:hello@relay.ai?subject=Industry%20solution" className="industry-card reveal" key={industry.number} style={{ transitionDelay: `${(index % 4) * 65}ms` }}>
                <div className="industry-top"><span className="industry-icon"><Icon size={19} strokeWidth={1.7} /></span><span>{industry.number}</span></div>
                <h3>{industry.name}</h3><p>{industry.description}</p>
                {industry.note && <small className="industry-note">{industry.note}</small>}
                <span className="industry-link">Explore solution <ArrowUpRight size={14} /></span>
              </a>;
            })}
          </div>
        </div>
      </section>

      <section id="product" className="conversation-section section-pad">
        <div className="section-container">
          <div className="section-heading conversation-heading reveal">
            <div><span className="section-index">06 / THE HUMAN SIDE OF AI</span><h2>More than a voice.<br /><span>A better conversation.</span></h2></div>
            <p>Every call is a chance to understand, help, and move things forward. Relay makes that feel effortless.</p>
          </div>
          <div className="conversation-grid">
            <div className="conversation-visual reveal">
              <div className="conversation-halo" />
              <div className="conversation-core"><div className="core-avatar"><AudioLines size={28} /></div><span>RELAY VOICE AGENT</span><div className="core-wave">{Array.from({ length: 31 }, (_, i) => <i key={i} style={{ "--wave-height": `${10 + ((i * 13 + 19) % 35)}px` } as CSSProperties} />)}</div><button className="preview-play" type="button" aria-label={callPlaying ? "Pause sample call" : "Play sample call"} onClick={() => setCallPlaying(!callPlaying)}>{callPlaying ? <span className="pause-symbol">Ⅱ</span> : <Play size={13} fill="currentColor" />}</button><span className="preview-status">{callPlaying ? "PLAYING SAMPLE CALL" : "HEAR A SAMPLE CONVERSATION"}</span></div>
              <span className="floating-label label-natural"><AudioLines size={13} /> Natural voices</span>
              <span className="floating-label label-context"><Sparkles size={13} /> Context-aware</span>
              <span className="floating-label label-language">24/7 <span>always ready</span></span>
            </div>
            <div className="conversation-copy reveal">
              <div className="conversation-point"><span className="point-icon"><AudioLines size={17} /></span><div><h3>Sound like a conversation, not a script.</h3><p>Natural-sounding voices and flexible personalities make every interaction feel considered.</p></div></div>
              <div className="conversation-point"><span className="point-icon"><MessageCircle size={17} /></span><div><h3>Understand what people really mean.</h3><p>Agents listen for context, respond to intent, and keep the conversation moving in the right direction.</p></div></div>
              <div className="conversation-point"><span className="point-icon"><Workflow size={17} /></span><div><h3>Turn good conversations into action.</h3><p>Summaries, outcomes, and follow-up workflows help your team pick up right where the call ends.</p></div></div>
              <a className="button button-dark" href="#contact">Meet your AI workforce <ArrowRight size={15} /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="why" className="why-section section-pad">
        <div className="section-container why-layout">
          <div className="why-main reveal">
            <span className="section-index">07 / A BETTER WAY TO CONNECT</span>
            <h2>The next call<br />could change <span>everything.</span></h2>
            <p>Good conversations create momentum. Relay helps your team make room for more of them, without losing the human touch.</p>
            <a className="button button-outline" href="#contact">See what’s possible <ArrowUpRight size={15} /></a>
          </div>
          <div className="why-points">
            {[
              { icon: AudioLines, title: "Human-like conversations", text: "Natural voices and context-aware responses." },
              { icon: MessageCircle, title: "Multilingual by design", text: "Make space for more customers to be heard." },
              { icon: Radio, title: "Operations that scale", text: "Grow your reach without growing the busywork." },
              { icon: Workflow, title: "Follow-through built in", text: "Connect each outcome to a thoughtful next step." },
              { icon: Sparkles, title: "Insight in every interaction", text: "Find the signals hidden in everyday calls." },
              { icon: Zap, title: "Flexible by nature", text: "Fit into the tools and workflows you rely on." },
            ].map((point, index) => {
              const Icon = point.icon;
              return <div className="why-point reveal" key={point.title} style={{ transitionDelay: `${(index % 2) * 80}ms` }}><span className="why-icon"><Icon size={16} /></span><div><h3>{point.title}</h3><p>{point.text}</p></div><span className="why-number">0{index + 1}</span></div>;
            })}
          </div>
        </div>
      </section>

      <section id="pricing" className="pricing-section section-pad">
        <div className="section-container">
          <div className="pricing-heading reveal">
            <span className="section-index">08 / SIMPLE, FLEXIBLE PRICING</span>
            <h2>Room to grow.<br /><span>Pricing that fits.</span></h2>
            <p>Start with what you need. Scale your calling workforce as your business grows.</p>
            <div className="billing-switch" aria-label="Billing period">
              <button type="button" className={!annual ? "billing-active" : ""} aria-pressed={!annual} onClick={() => setAnnual(false)}>Monthly</button>
              <button type="button" className={annual ? "billing-active" : ""} aria-pressed={annual} onClick={() => setAnnual(true)}>Yearly <span>Flexible</span></button>
            </div>
          </div>
          <div className="pricing-grid">
            {plans.map((plan, index) => <article className={`pricing-card reveal${plan.featured ? " pricing-featured" : ""}`} key={plan.name} style={{ transitionDelay: `${index * 100}ms` }}>
              {plan.featured && <span className="popular-tag"><Sparkles size={12} /> MOST FLEXIBLE</span>}
              <span className="plan-name">{plan.name.toUpperCase()}</span>
              <p className="plan-description">{plan.description}</p>
              <div className="plan-price">Custom<span> / {annual ? "annual" : "monthly"} plan</span></div>
              <p className="plan-caption">Pricing tailored to your calling needs.</p>
              <a className={plan.featured ? "button button-orange plan-button" : "button button-plan plan-button"} href={`mailto:hello@relay.ai?subject=${encodeURIComponent(`${plan.name} plan inquiry`)}`}>{plan.name === "Enterprise" ? "Contact sales" : "Talk to our team"} <ArrowRight size={14} /></a>
              <div className="plan-divider" />
              <span className="plan-features-label">WHAT&apos;S INCLUDED</span>
              <ul>{plan.features.map((feature) => <li key={feature}><span><Check size={12} /></span>{feature}</li>)}</ul>
            </article>)}
          </div>
          <p className="pricing-note reveal"><span><Phone size={13} /></span> Calling usage may be billed separately. Contact us for a quote configured to your needs.</p>
        </div>
      </section>

      <section id="resources" className="proof-section section-pad">
        <div className="section-container">
          <div className="proof-heading reveal">
            <span className="section-index">09 / BUILT ON REAL CONVERSATIONS</span>
            <h2>Good work deserves<br /><span>a good story.</span></h2>
            <p>We’re making room for the voices and teams who will shape what Relay becomes.</p>
          </div>
          <div className="proof-grid">
            <article className="testimonial-placeholder reveal">
              <span className="placeholder-label"><span /> CUSTOMER STORY PLACEHOLDER</span>
              <span className="quote-mark">“</span>
              <p>“A customer story will live here. We’ll share a real team’s experience once it’s ready to tell.”</p>
              <div className="quote-author"><span className="author-avatar">?</span><span><strong>Customer name</strong><small>Role · Company</small></span><span className="quote-meta">PLACEHOLDER</span></div>
            </article>
            <div className="proof-side reveal">
              <div className="proof-note"><Sparkles size={17} /><div><strong>Real voices. Real impact.</strong><p>We believe trust is earned through honest stories, not made-up numbers.</p></div></div>
              <div className="logo-placeholder-grid">
                {[1, 2, 3, 4].map((item) => <div className="logo-placeholder" key={item}><span className="logo-mark" /><span>YOUR LOGO</span></div>)}
              </div>
              <span className="placeholder-caption">Customer logos and case studies will be added with permission.</span>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="faq-section section-pad">
        <div className="section-container faq-layout">
          <div className="faq-heading reveal"><span className="section-index">10 / GOOD TO KNOW</span><h2>Questions,<br /><span>meet answers.</span></h2><p>Still curious? We’re just a conversation away.</p><a href="mailto:hello@relay.ai?subject=Relay%20question" className="text-link">Ask us anything <ArrowUpRight size={14} /></a></div>
          <div className="faq-list reveal">
            {faqs.map((faq) => <details className="faq-item" key={faq.question}>
              <summary>{faq.question}<span className="faq-plus">+</span></summary>
              <p>{faq.answer}</p>
            </details>)}
          </div>
        </div>
      </section>

      <section id="contact" className="cta-section">
        <div className="cta-glow" aria-hidden="true" />
        <div className="section-container cta-container reveal">
          <span className="cta-kicker"><span className="cta-orb" /> THE FUTURE IS ON THE LINE</span>
          <h2>Ready to put your calling<br />operations on <span>autopilot?</span></h2>
          <p>Build your AI calling workforce, automate conversations, and focus on growing your business.</p>
          <div className="cta-actions"><a className="button button-orange" href="mailto:hello@relay.ai?subject=Get%20started">Get started <ArrowRight size={15} /></a><a className="button button-cta-ghost" href="mailto:hello@relay.ai?subject=Talk%20to%20sales">Talk to sales <ArrowUpRight size={15} /></a></div>
          <div className="cta-foot"><span><Check size={13} /> No pressure. Just a good conversation.</span><span><ShieldCheck size={13} /> Built with care for your business.</span></div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-container">
          <div className="footer-top">
            <div className="footer-brand-col"><BrandMark light /><p>A calling workforce for the conversations that move your business forward.</p><a className="footer-email" href="mailto:hello@relay.ai">hello@relay.ai <ArrowUpRight size={13} /></a></div>
            <div className="footer-links">
              <div><span>PLATFORM</span><a href="#product">Product</a><a href="#features">Features</a><a href="#showcase">How it works</a><a href="#pricing">Pricing</a></div>
              <div><span>EXPLORE</span><a href="#industries">Solutions</a><a href="#industries">Industries</a><a href="#resources">Customer stories</a><a href="#faq">FAQs</a></div>
              <div><span>COMPANY</span><a href="#why">About us</a><a href="mailto:hello@relay.ai?subject=Contact">Contact</a><a href="mailto:hello@relay.ai?subject=Documentation">Documentation</a><a href="#contact">Get started</a></div>
              <div><span>THE FINE PRINT</span><a href="mailto:hello@relay.ai?subject=Privacy%20policy">Privacy policy</a><a href="mailto:hello@relay.ai?subject=Terms%20and%20conditions">Terms & conditions</a><a href="mailto:hello@relay.ai?subject=Security">Security</a></div>
            </div>
          </div>
          <div className="footer-bottom"><span>© 2025 Relay Voice, Inc. All rights reserved.</span><span className="footer-made"><i /> Made for better conversations.</span><div className="footer-socials"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><span>in</span></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><span>ig</span></a><a href="https://x.com/" target="_blank" rel="noreferrer" aria-label="X"><span>x</span></a></div></div>
        </div>
      </footer>

      <nav className="chapter-rail" aria-label="Page sections">
        {pageSections.map((section, index) => (
          <a
            href={`#${section.id}`}
            key={section.id}
            className={`chapter-link${activeSection === section.id ? " chapter-link-active" : ""}`}
            aria-label={`Go to ${section.label}`}
            aria-current={activeSection === section.id ? "location" : undefined}
          >
            <span className="chapter-label"><span>{String(index + 1).padStart(2, "0")}</span>{section.label}</span>
            <span className="chapter-dot" />
          </a>
        ))}
      </nav>
    </main>
  );
}
