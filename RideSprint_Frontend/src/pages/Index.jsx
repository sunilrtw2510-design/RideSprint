import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose, DialogDescription } from "@/components/ui/dialog";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Clock, MapPin, Star, ChevronRight, X } from "lucide-react";
import VehicleCard from "@/components/VehicleCard";
import { getVehicles } from "@/api/Service/vehicleService";
import testimonialService from "@/api/Service/testimonialService";
import heroBg from "@/assets/hero-bg.jpg";
import { useState, useEffect } from "react";



const stats = [
  { value: "500+", label: "Vehicles" },
  { value: "10K+", label: "Happy Riders" },
  { value: "50+", label: "Locations" },
  { value: "4.9", label: "Rating" }
];
const features = [
  { icon: Shield, title: "Fully Insured", desc: "Every rental comes with comprehensive insurance coverage for your peace of mind." },
  { icon: Clock, title: "24/7 Support", desc: "Our team is always ready to assist you, day or night, wherever you are." },
  { icon: MapPin, title: "Flexible Pickup", desc: "Choose from 50+ locations or get doorstep delivery at no extra cost." }
];
const Index = () => {

  const [vehicles, setVehicles] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const [loading, setLoading] = useState(true);

  const truncateText = (text, limit = 120) => {
    if (text.length <= limit) return text;
    return text.substring(0, limit) + "...";
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const vehiclesRes = await getVehicles();
        setVehicles(vehiclesRes.data);
        
        const testimonialsRes = await testimonialService.getTestimonials();
        const activeTestimonials = testimonialsRes.filter(t => t.status === 1).slice(0, 3);
        setTestimonials(activeTestimonials);
      } catch (error) {
        console.error("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  
  return (
  <Layout>
  <section className="relative min-h-[90vh] flex items-center overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroBg} alt="RideSprint hero" width={1920} height={1080} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/30" />
    </div>
    <div className="section-container relative z-10 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-2xl"
      >
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-background leading-tight mb-6">
          Your Next <span className="gradient-text">Adventure</span> Starts Here
        </h1>
        <p className="text-lg text-background/70 mb-8 max-w-lg leading-relaxed">
          Explore the open road with our premium fleet of bikes and cars. Book in seconds, ride in minutes.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link to="/vehicles">
            <Button variant="hero" size="lg" className="text-base px-8">
              Browse Vehicles <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Link to="/about">
            <Button variant="hero-outline" size="lg" className="text-base px-8">
              Learn More
            </Button>
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-2xl"
      >
        {stats.map((s) => <div key={s.label} className="bg-background/10 backdrop-blur-md rounded-xl p-4 border border-background/10 text-center">
          <div className="text-2xl font-heading font-bold text-primary">{s.value}</div>
          <div className="text-xs text-background/60 mt-1">{s.label}</div>
        </div>)}
      </motion.div>
    </div>
  </section>

  {
    /* Features */
  }
  <section className="py-20 bg-background">
    <div className="section-container">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Why Choose <span className="text-primary">RideSprint</span>?</h2>
        <p className="text-muted-foreground max-w-xl mx-auto">We deliver an unmatched rental experience with premium vehicles, transparent pricing, and world-class service.</p>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((f, i) => <motion.div
          key={f.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className="glass-card p-8 text-center hover:border-primary/30 transition-colors"
        >
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
            <f.icon className="w-7 h-7 text-primary" />
          </div>
          <h3 className="font-heading font-semibold text-lg mb-2">{f.title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
        </motion.div>)}
      </div>
    </div>
  </section>

  {
    /* Featured Vehicles */
  }
  <section className="py-20 bg-muted/50">
    <div className="section-container">
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">Featured <span className="text-primary">Vehicles</span></h2>
          <p className="text-muted-foreground">Hand-picked rides for every style and budget.</p>
        </div>
        <Link to="/vehicles" className="hidden md:flex items-center gap-1 text-primary font-medium hover:gap-2 transition-all">
          View All <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
       {vehicles.slice(0, 6).map((v, i) => (
  <VehicleCard key={v._id} vehicle={v} index={i} />
))}
      </div>
      <div className="md:hidden text-center mt-8">
        <Link to="/vehicles">
          <Button variant="outline" size="lg">View All Vehicles</Button>
        </Link>
      </div>
    </div>
  </section>

  {
    /* Testimonials */
  }
  <section className="py-20 bg-background">
    <div className="section-container">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">What Riders <span className="text-primary">Say</span></h2>
        <p className="text-muted-foreground max-w-xl mx-auto">Thousands of satisfied customers trust RideSprint for their journeys.</p>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => {
          const displayText = truncateText(t.Testimonial, 120);
          const isLong = t.Testimonial.length > 120;
          
          return <motion.div
            key={t._id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="glass-card p-8 flex flex-col"
          >
            <div className="flex gap-0.5 mb-4">
              {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-4 h-4 text-primary fill-primary" />)}
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow break-words whitespace-normal">"{ displayText }"</p>
            {isLong && (
              <button
                onClick={() => setSelectedTestimonial(t)}
                className="text-primary text-xs font-medium hover:underline mb-4 text-left"
              >
                Read More
              </button>
            )}
            <div>
              <p className="font-heading font-semibold text-sm">{ t.UserName }</p>
              <p className="text-xs text-muted-foreground">Verified Rider</p>
            </div>
          </motion.div>
        })}
      </div>
    </div>
  </section>

  <Dialog open={!!selectedTestimonial} onOpenChange={(open) => !open && setSelectedTestimonial(null)}>
    <DialogContent className="max-w-2xl">
      <DialogHeader>
        <DialogTitle className="text-2xl">Customer Testimonial</DialogTitle>
        <DialogDescription>
          Customer feedback and reviews about our rental service
        </DialogDescription>
      </DialogHeader>
      {selectedTestimonial && (
        <div className="space-y-6">
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-5 h-5 text-primary fill-primary" />)}
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground italic" style={{wordWrap: 'break-word', overflowWrap: 'break-word', wordBreak: 'break-word'}}>"{ selectedTestimonial.Testimonial }"</p>
          <div className="pt-4 border-t">
            <p className="font-heading font-semibold text-lg">{ selectedTestimonial.UserName }</p>
            <p className="text-sm text-muted-foreground">Verified Rider</p>
          </div>
        </div>
      )}
    </DialogContent>
  </Dialog>

  {
    /* CTA */
  }
  <section className="py-20 bg-secondary">
    <div className="section-container text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-foreground mb-4">Ready to Hit the Road?</h2>
        <p className="text-secondary-foreground/70 max-w-lg mx-auto mb-8">Book your dream ride in under 60 seconds. No hidden fees, no hassle.</p>
        <Link to="/booking">
          <Button variant="hero" size="lg" className="text-base px-10">
            Book Your Ride <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
      </motion.div>
    </div>
  </section>
</Layout>
);
};
export default Index;
