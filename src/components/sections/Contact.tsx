import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { Send, Mail, MapPin, Phone, Loader2 } from "lucide-react"
import { useRef, useState } from "react"
import { Button } from "../ui/button"
import { TiltCard } from "../ui/TiltCard"

export function Contact() {
  const containerRef = useRef<HTMLElement>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Parallax transform
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  const blobY = useTransform(smoothProgress, [0, 1], ["-80%", "80%"])
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // simulate form submission
    await new Promise(r => setTimeout(r, 1000))
    setIsSubmitting(false)
    alert("Message successfully sent! (Mock Contact handler)")
    // Typically we would clear the form here
  }

  return (
    <section ref={containerRef} id="contact" className="py-24 bg-background relative overflow-hidden border-t border-border perspective-[2000px]">
      <motion.div style={{ y: blobY }} className="absolute inset-y-0 right-0 w-[800px] bg-secondary/20 rounded-full blur-[150px] -z-10 transform translate-x-1/4" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 perspective-[2000px]">
          <motion.div
            initial={{ opacity: 0, rotateY: -30, x: -100 }}
            whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
            className="transform-style-3d origin-left"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
              Ready to transform your data?
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-md">
              Get in touch with our team to schedule a personalized demo or ask any questions you might have about NovaSaaS.
            </p>
            
            <div className="space-y-6 mb-10">
              <motion.div whileHover={{ scale: 1.05, x: 10 }} className="flex items-center gap-4 cursor-pointer p-4 rounded-xl hover:bg-card border border-transparent hover:border-border/50 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Email us</p>
                  <p className="text-muted-foreground text-sm">hello@novasaas.com</p>
                </div>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05, x: 10 }} className="flex items-center gap-4 cursor-pointer p-4 rounded-xl hover:bg-card border border-transparent hover:border-border/50 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Call us</p>
                  <p className="text-muted-foreground text-sm">+1 (555) 123-4567</p>
                </div>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05, x: 10 }} className="flex items-center gap-4 cursor-pointer p-4 rounded-xl hover:bg-card border border-transparent hover:border-border/50 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Visit us</p>
                  <p className="text-muted-foreground text-sm">100 Innovation Drive, SF, CA</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, rotateY: 30, x: 100 }}
            whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.3 }}
            className="transform-style-3d origin-right"
          >
            <TiltCard className="h-full block">
              <div className="bg-card/60 backdrop-blur-xl border border-border/50 rounded-3xl p-8 shadow-2xl shadow-black/10">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="first-name" className="text-sm font-medium text-foreground">First name</label>
                      <input 
                        id="first-name"
                        type="text" 
                        required
                        className="w-full bg-background border border-input rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors shadow-sm"
                        placeholder="John"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="last-name" className="text-sm font-medium text-foreground">Last name</label>
                      <input 
                        id="last-name"
                        type="text" 
                        required
                        className="w-full bg-background border border-input rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors shadow-sm"
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">Work Email</label>
                    <input 
                      id="email"
                      type="email" 
                      required
                      className="w-full bg-background border border-input rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors shadow-sm"
                      placeholder="john@company.com"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-foreground">Project Details</label>
                    <textarea 
                      id="message"
                      rows={5}
                      required
                      className="w-full bg-background border border-input rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-none shadow-sm"
                      placeholder="Tell us about your needs..."
                    />
                  </div>
                  
                  <Button type="submit" size="lg" className="w-full shadow-lg shadow-primary/20 h-14 rounded-xl text-base" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Send className="w-4 h-4 mr-2" /> Send Message</>}
                  </Button>
                </form>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
