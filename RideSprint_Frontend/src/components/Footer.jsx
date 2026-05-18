import { Link } from "react-router-dom";
import { Zap, Mail, Phone, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import contactInfoService from "../api/Service/ContactInfoService";


const Footer = () => {

const footerLinkClass = "text-sm text-secondary-foreground/70 hover:text-primary transition-colors";

const [contactInfo, setContactInfo] = useState({});

useEffect(() => {
  fetchContact();
}, []);

const fetchContact = async () => {
  try {
    const data = await contactInfoService.getContactInfos();
    if (data.length > 0) {
      setContactInfo(data[0]);
    }
  } catch (error) {
    console.error(error);
  }
};

 return ( 
<footer className="bg-secondary text-secondary-foreground">
  <div className="section-container py-16">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
      <div>
        <Link to="/" className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-heading font-bold text-xl">
            Ride<span className="text-primary">Sprint</span>
          </span>
        </Link>
        <p className="text-secondary-foreground/70 text-sm leading-relaxed">
          Premium bike and car rentals for every adventure. Fast, reliable, and affordable.
        </p>
      </div>

      <div>
        <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
        <div className="flex flex-col gap-2">
          {[
            { to: "/", label: "Home" },
            { to: "/about", label: "About Us" },
            { to: "/faqs", label: "FAQs" },
            { to: "/privacy-policy", label: "Privacy Policy" },
            { to: "/terms-of-use", label: "Terms of Use" },
            { to: "/admin/login", label: "Admin Login" }
          ].map((l) => <Link key={l.to} to={l.to} className={footerLinkClass}>
            {l.label}
          </Link>)}
        </div>
      </div>

      <div>
        <h4 className="font-heading font-semibold mb-4">Vehicle Types</h4>
        <div className="flex flex-col gap-2">
          {[
            "Sport Bikes",
            "Cruiser Bikes",
            "Adventure Bikes",
            "Luxury Cars",
            "SUVs & Sedans",
          ].map((vehicleType) => (
            <Link key={vehicleType} to="/vehicles" className={footerLinkClass}>
              {vehicleType}
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-heading font-semibold mb-4">Contact Us</h4>
        <div className="flex flex-col gap-3 text-sm text-secondary-foreground/70">
          <Link to="/contact" className={`flex items-center gap-2 ${footerLinkClass}`}>
            <MapPin className="w-4 h-4 text-primary" />
            <span>{contactInfo?.Address}</span>
          </Link>
          <a href={`tel:${contactInfo?.ContactNo || ""}`} className={`flex items-center gap-2 ${footerLinkClass}`}>
            <Phone className="w-4 h-4 text-primary" />
            <span>{contactInfo?.ContactNo}</span>
          </a>
          <a href={`mailto:${contactInfo?.EmailId || ""}`} className={`flex items-center gap-2 ${footerLinkClass}`}>
            <Mail className="w-4 h-4 text-primary" />
            <span>{contactInfo?.EmailId}</span>
          </a>
        </div>
      </div>
    </div>

    <div className="border-t border-secondary-foreground/10 mt-12 pt-8 text-center text-sm text-secondary-foreground/50">
      © {(/* @__PURE__ */ new Date()).getFullYear()} RideSprint. All rights reserved.
    </div>
  </div>
</footer>
 );
};
export default Footer;
