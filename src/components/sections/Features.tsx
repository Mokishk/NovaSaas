import { motion, type Variants } from "framer-motion"
import { mockApi, IconMap } from "../../lib/data"
import { TiltCard } from "../ui/TiltCard"

const features = mockApi.getFeatures()

const containerVariants: Variants = {
  hidden: { perspective: 2000 },
  visible: {
    perspective: 2000,
    transition: { staggerChildren: 0.15 }
  }
}

// 3D Flip animation
const flipVariants: Variants = {
  hidden: { opacity: 0, rotateX: -90, y: 50 },
  visible: { 
    opacity: 1, 
    rotateX: 0, 
    y: 0,
    transition: { type: "spring", stiffness: 200, damping: 20 } 
  }
}

export function Features() {
  return (
    <section id="features" className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">scale</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            NovaSaaS provides a comprehensive suite of tools designed to help you understand your data and make better decisions.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={flipVariants} style={{ transformOrigin: "top center" }}>
              <TiltCard className="h-full">
                <div className="h-full bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 shadow-xl shadow-black/5 flex flex-col items-start transition-colors hover:bg-card">
                  <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 ring-1 ring-primary/20 shadow-inner">
                    {IconMap[feature.icon]}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
