import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 text-foreground">
              Built by engineers, for data-driven teams
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-balance">
              We started NovaSaaS because we were tired of tools that required a PhD to operate. We believe that powerful analytics should be accessible, intuitive, and lightning fast.
            </p>
            
            <ul className="space-y-4 mb-8">
              {[
                "Zero complex configuration required",
                "Integrates with your existing stack in minutes",
                "Dedicated customer success team",
                "State-of-the-art infrastructure"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-foreground font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-2xl dark:opacity-50" />
            <div className="relative rounded-2xl border border-border bg-card p-2 shadow-2xl overflow-hidden aspect-square md:aspect-[4/3]">
              <div className="absolute inset-0 bg-muted/50" />
              <div className="absolute inset-0 flex items-center justify-center p-8">
                {/* Abstract visualization */}
                <div className="w-full h-full relative">
                   <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-pulse" />
                   <div className="absolute top-1/3 right-1/4 w-40 h-40 bg-secondary rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-pulse" style={{ animationDelay: '1s' }} />
                   <div className="absolute bottom-1/4 left-1/3 w-36 h-36 bg-accent rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-pulse" style={{ animationDelay: '2s' }} />
                   
                   <div className="absolute inset-0 border border-border/50 rounded-xl backdrop-blur-[2px] bg-background/20 dark:bg-background/40 z-10 flex flex-col p-6 shadow-inherit">
                      <div className="h-6 w-1/3 bg-muted-foreground/20 rounded mb-8" />
                      <div className="flex-1 flex items-end gap-2 text-primary/20">
                          {[40, 70, 45, 90, 65, 100, 80].map((h, i) => (
                             <div key={i} className="flex-1 bg-primary/40 rounded-t" style={{ height: `${h}%` }} />
                          ))}
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
