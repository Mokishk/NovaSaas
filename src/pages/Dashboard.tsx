import { motion } from "framer-motion"
import { LogOut, LayoutDashboard, Settings, Bell, Search, Activity, Users, CreditCard } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { Button } from "../components/ui/button"
import { ThemeToggle } from "../components/ui/theme-toggle"

export function Dashboard() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card/30 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <span className="text-xl font-bold tracking-tight text-foreground">NovaSaaS</span>
        </div>
        
        <div className="flex-1 py-6 px-4 space-y-2">
          <a href="#" className="flex items-center gap-3 px-3 py-2 bg-primary/10 text-primary rounded-md font-medium">
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-accent rounded-md font-medium transition-colors">
            <Activity className="w-5 h-5" /> Analytics
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-accent rounded-md font-medium transition-colors">
            <Users className="w-5 h-5" /> Audience
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-accent rounded-md font-medium transition-colors">
            <CreditCard className="w-5 h-5" /> Billing
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-accent rounded-md font-medium transition-colors">
            <Settings className="w-5 h-5" /> Settings
          </a>
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-4">
            <img src={user?.avatar} alt="Avatar" className="w-10 h-10 rounded-full bg-secondary" />
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-foreground truncate">{user?.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
          </div>
          <Button variant="outline" className="w-full justify-start text-muted-foreground" onClick={logout}>
            <LogOut className="w-4 h-4 mr-2" /> Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-background/50 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-sm hidden sm:block">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search analytics..." 
                className="w-full bg-secondary/50 border-none rounded-md pl-9 pr-4 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative hidden sm:inline-flex">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-primary rounded-full" />
            </Button>
            <ThemeToggle />
            {/* Mobile menu toggle would go here */}
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-6xl mx-auto space-y-8"
          >
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back, {user?.name}</h1>
              <p className="text-muted-foreground mt-1">Here's what's happening with your projects today.</p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Revenue", value: "$45,231.89", change: "+20.1%", positive: true },
                { label: "Active Users", value: "2,350", change: "+180", positive: true },
                { label: "Conversion Rate", value: "3.24%", change: "-0.1%", positive: false },
                { label: "Bounce Rate", value: "48.2%", change: "+2.4%", positive: false },
              ].map((metric, i) => (
                <div key={i} className="bg-card border border-border rounded-xl p-6 shadow-sm">
                  <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
                  <div className="flex items-baseline gap-2 mt-2">
                    <h3 className="text-2xl font-bold text-foreground">{metric.value}</h3>
                  </div>
                  <p className={`text-xs mt-2 ${metric.positive ? "text-emerald-500" : "text-destructive"}`}>
                    {metric.change} from last month
                  </p>
                </div>
              ))}
            </div>

            {/* Charts Area (Simulated) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6 shadow-sm min-h-[400px] flex flex-col">
                <h3 className="font-semibold text-foreground mb-6">Revenue Overview</h3>
                <div className="flex-1 flex items-end gap-2 text-primary/20 pt-10">
                  {[40, 70, 45, 90, 65, 100, 80, 50, 75, 40, 85, 120].map((h, i) => (
                    <motion.div 
                      key={i} 
                      className="flex-1 bg-primary/30 rounded-t hover:bg-primary transition-colors cursor-pointer" 
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 1, delay: i * 0.05, ease: "easeOut" }}
                    />
                  ))}
                </div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6 shadow-sm min-h-[400px]">
                <h3 className="font-semibold text-foreground mb-6">Recent Activity</h3>
                <div className="space-y-6">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-secondary shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground">User signed up</p>
                        <p className="text-xs text-muted-foreground h-3 w-32 bg-secondary rounded mt-1"></p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
