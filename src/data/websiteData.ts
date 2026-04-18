import { Clock, Mail, MapPin, Phone } from "lucide-react";

export const websiteData = {
  meta: {
    title: "Vitae Careers",
    description: "Comprehensive Career Counselling by Experts",
    email: "careervitae2025@gmail.com",
    phone: "+91 9335879877",
    address: "C-703, Tower-C, The Grace Sector-B, Sushant Golf City, Lucknow-226030",
    timings: [
      { day: "Monday-Friday", hours: "17:00 PM – 20:00 PM" },
      { day: "Saturday", hours: "Closed" },
      { day: "Sunday", hours: "10:00 AM – 14:30 PM" }
    ],
    socials: {
      facebook: "https://www.facebook.com/profile.php?id=61576837301032",
      twitter: "https://x.com/VitaeCareers",
      instagram: "https://www.instagram.com/careercounseloran?igsh=bmxlbjBub2JhY25s",
      linkedin: "https://www.linkedin.com/in/cca-a-n-sharma-831787323/"
    }
  },
  nav: [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Why It Matters", path: "/why" },
    { label: "Career Assessment", path: "/assessment" },
    { label: "Gallery", path: "/gallery" },
    { label: "Blog", path: "/blog" },
    { label: "Contact Us", path: "/contact" }
  ]
};
