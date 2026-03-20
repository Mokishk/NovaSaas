import { motion, type Variants } from "framer-motion"
import { Star } from "lucide-react"
import { mockApi } from "../../lib/data"
import { TiltCard } from "../ui/TiltCard"

const testimonials = mockApi.getTestimonials()

// 3D Slide from depth translation
const depthVariants: Variants = {
  hidden: { opacity: 0, z: -500, scale: 0.8 },
  visible: { 
    opacity: 1, 
    z: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 20 } 
  }
}

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden perspective-[2000px]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[100px] -z-10" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            Loved by forward-thinking teams
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our customers have to say about NovaSaaS.
          </p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { perspective: 2000 },
            visible: { perspective: 2000, transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transform-style-3d"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} variants={depthVariants}>
              <TiltCard className="h-full">
                <div className="bg-card border border-border rounded-xl p-6 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-primary/10 transition-shadow relative overflow-hidden group h-full flex flex-col">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Star className="w-24 h-24 text-primary" strokeWidth={1} />
                  </div>
                  
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed relative z-10 flex-1">
                    "{testimonial.content}"
                  </p>
                  
                  <div className="flex items-center gap-4 relative z-10 mt-auto">
                    <div className={`w-10 h-10 rounded-full ${testimonial.bg} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-md`}>
                      {testimonial.initials}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">{testimonial.author}</h4>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
