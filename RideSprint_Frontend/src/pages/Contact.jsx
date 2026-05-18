import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import contactQueryService from "../api/Service/ContactUsQueriesService";
import contactInfoService from "../api/Service/ContactInfoService";

const Contact = () => {
  const [sending, setSending] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    EmailId: "",
    ContactNumber: "",
    Subject: "",
    Message: ""
  });
  const [contactInfo, setContactInfo] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      await contactQueryService.createContactQuery(formData);

      toast.success("Message sent successfully");

      setFormData({
        name: "",
        EmailId: "",
        ContactNumber: "",
        Subject: "",
        Message: ""
      });

    } catch (error) {
      console.error(error);
      toast.error("Failed to send message");
    } finally {
      setSending(false);
    }
  };

  const fetchContactInfo = async () => {
  try {
    const data = await contactInfoService.getContactInfos();
    setContactInfo(data[0]); // usually ek hi record hota hai
  } catch (error) {
    console.error(error);
  }
};

useEffect(() => {
  fetchContactInfo();
}, []);

  return <Layout>
    <section className="py-16 min-h-screen">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <h1 className="text-3xl md:text-4xl font-heading font-bold mb-3">Get in <span className="text-primary">Touch</span></h1>
          <p className="text-muted-foreground max-w-md mx-auto">Have a question or need help? We'd love to hear from you.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 flex flex-col gap-6">
            {[
  {
    icon: MapPin,
    label: "Address",
    value: contactInfo?.Address || "Loading..."
  },
  {
    icon: Phone,
    label: "Phone",
    value: contactInfo?.ContactNo || "Loading..."
  },
  {
    icon: Mail,
    label: "Email",
    value: contactInfo?.EmailId || "Loading..."
  }
].map((item) => <div key={item.label} className="glass-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-heading font-semibold text-sm mb-1">{item.label}</p>
                <p className="text-muted-foreground text-sm">{item.value}</p>
              </div>
            </div>)}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass-card p-8 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Name</label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Email</label>
                <Input
                  name="EmailId"
                  value={formData.EmailId}
                  onChange={handleChange}
                  required
                  type="email"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Phone</label>
              <Input
                name="ContactNumber"
                value={formData.ContactNumber}
                onChange={handleChange}
                type="tel"
                placeholder="+91 0000000000"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Subject</label>
              <Input
                name="Subject"
                value={formData.Subject}
                onChange={handleChange}
                required
                placeholder="How can we help?"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Message</label>
              <Textarea
                name="Message"
                value={formData.Message}
                onChange={handleChange}
                required
                placeholder="Tell us more..."
                rows={5}
              />
            </div>
            <Button type="submit" className="self-start" disabled={sending}>
              {sending ? "Sending..." : <><Send className="w-4 h-4" /> Send Message</>}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  </Layout>;
};
export default Contact;
