import { BarChart3, Zap, Shield, Globe, Cpu, LineChart } from "lucide-react"

// Mock API for dynamic content
export const mockApi = {
  getFeatures: () => [
    {
      icon: "BarChart3",
      title: "Real-time Analytics",
      description: "Monitor your key metrics and performance indicators the moment they happen without any lag."
    },
    {
      icon: "Cpu",
      title: "AI-Powered Insights",
      description: "Our machine learning models automatically identify trends, anomalies, and opportunities."
    },
    {
      icon: "Zap",
      title: "Lightning Fast",
      description: "Built on a modern tech stack ensuring your data queries return in milliseconds, not minutes."
    },
    {
      icon: "Shield",
      title: "Bank-Grade Security",
      description: "Your data is encrypted at rest and in transit. We comply with all major privacy regulations."
    },
    {
      icon: "Globe",
      title: "Global CDN",
      description: "Access your dashboard from anywhere in the world with incredibly low latency."
    },
    {
      icon: "LineChart",
      title: "Predictive Forecasting",
      description: "Look into the future and forecast revenue, churn, and growth with 95% accuracy."
    }
  ],
  
  getServices: () => [
    {
      name: "Starter",
      price: "$49",
      description: "Perfect for small teams and startups just getting off the ground.",
      features: ["Up to 10 team members", "10GB Storage", "Basic Analytics", "Community Support", "Email Integration"],
      popular: false,
      cta: "Start Free Trial"
    },
    {
      name: "Professional",
      price: "$99",
      description: "Ideal for growing organizations that need more power and security.",
      features: ["Up to 50 team members", "100GB Storage", "Advanced AI Analytics", "Priority Support", "Custom Integrations", "Role-based access"],
      popular: true,
      cta: "Get Started"
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large scale organizations with complex requirements.",
      features: ["Unlimited team members", "Unlimited Storage", "Dedicated Account Manager", "24/7 Phone Support", "SSO Authentication", "Custom SLAs", "On-premise option"],
      popular: false,
      cta: "Contact Sales"
    }
  ],

  getTestimonials: () => [
    {
      content: "NovaSaaS completely transformed how we view our user data. What used to take days of SQL queries now takes seconds.",
      author: "Sarah Johnson",
      role: "VP of Product, TechCorp",
      initials: "SJ",
      bg: "bg-blue-500"
    },
    {
      content: "The predictive insights helped us identify churn risks before they happened. We reduced churn by 24% in the first quarter.",
      author: "Michael Chen",
      role: "Growth Lead, StartupX",
      initials: "MC",
      bg: "bg-emerald-500"
    },
    {
      content: "Integration was painless. We were up and running in less than an hour, and the dashboard is incredibly intuitive.",
      author: "Jessica Williams",
      role: "CTO, DataDriven",
      initials: "JW",
      bg: "bg-purple-500"
    },
    {
      content: "The level of detail available in the real-time analytics is unmatched. I recommend NovaSaaS to every founder I meet.",
      author: "David Lee",
      role: "Founder, InnovateHQ",
      initials: "DL",
      bg: "bg-orange-500"
    },
    {
      content: "Finally, an analytics platform that our non-technical team members can actually use without constantly pinging engineering.",
      author: "Amanda Garcia",
      role: "Marketing Director, ScaleInc",
      initials: "AG",
      bg: "bg-pink-500"
    },
    {
      content: "We evaluated 5 different enterprise analytics solutions. NovaSaaS won hands down on performance, usability, and price.",
      author: "Robert Taylor",
      role: "Engineering Manager, BigCo",
      initials: "RT",
      bg: "bg-indigo-500"
    }
  ]
}

// Helper to map string icon names to real Lucide components
export const IconMap: Record<string, React.ReactNode> = {
  BarChart3: <BarChart3 className="h-6 w-6 text-primary" />,
  Cpu: <Cpu className="h-6 w-6 text-primary" />,
  Zap: <Zap className="h-6 w-6 text-primary" />,
  Shield: <Shield className="h-6 w-6 text-primary" />,
  Globe: <Globe className="h-6 w-6 text-primary" />,
  LineChart: <LineChart className="h-6 w-6 text-primary" />
}
