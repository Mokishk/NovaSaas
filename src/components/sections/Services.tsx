import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { Check } from "lucide-react"
import { useRef } from "react"
import { Link } from "react-router-dom"
import { Button } from "../ui/button"
import { mockApi } from "../../lib/data"
import { TiltCard } from "../ui/TiltCard"

const tiers = mockApi.getServices()

export function Services() {
  const containerRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Smooth parallax moving the glowing blur background
  const blobY = useTransform(useSpring(scrollYProgress), [0, 1], ["-100%", "100%"])

  return (
    <section ref={containerRef} id="services" className="py-24 bg-secondary/30 relative overflow-hidden perspective-[2000px]">
      <motion.div style={{ y: blobY }} className="absolute top-1/2 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10 translate-x-[-30%]" />
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], ["100%", "-100%"]) }} className="absolute top-1/2 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[120px] -z-10 translate-x-[30%]" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-muted-foreground">
            No hidden fees. No surprises. Choose the plan that best fits your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5, rotateY: 45 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2, type: "spring", bounce: 0.4 }}
              className={tier.popular ? "md:-mt-4 md:mb-4 z-10" : ""}
            >
              <TiltCard className="h-full">
                <div className={`h-full relative flex flex-col p-8 rounded-3xl border backdrop-blur-md transition-all ${
                  tier.popular 
                    ? "border-primary/50 bg-card shadow-2xl shadow-primary/20" 
                    : "border-border/50 bg-card/60 hover:bg-card/80 shadow-xl shadow-black/5"
                }`}>
                  {tier.popular && (
                    <div className="absolute top-0 right-8 -translate-y-1/2">
                      <span className="bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg shadow-primary/30">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-foreground mb-2">{tier.name}</h3>
                    <p className="text-muted-foreground text-sm mb-6 h-10">{tier.description}</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-extrabold text-foreground tracking-tight">{tier.price}</span>
                      {tier.price !== "Custom" && <span className="text-muted-foreground font-medium">/mo</span>}
                    </div>
                  </div>
                  
                  <ul className="space-y-4 mb-8 flex-1">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-1 bg-primary/10 p-1 rounded-full">
                          <Check className="h-3 w-3 text-primary shrink-0" strokeWidth={3} />
                        </div>
                        <span className="text-sm text-foreground/90 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link to="/register" className="w-full">
                    <Button 
                      variant={tier.popular ? "default" : "outline"} 
                      className={`w-full py-6 text-base ${tier.popular ? "shadow-lg shadow-primary/25" : "border-border/50"}`}
                      size="lg"
                    >
                      {tier.cta}
                    </Button>
                  </Link>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
