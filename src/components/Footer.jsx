import { motion } from 'framer-motion';
import { 
  Rocket, 
  Mail, 
  Phone, 
  MapPin, 
  Twitter, 
  Facebook, 
  Instagram, 
  Linkedin,
  Github,
  ArrowRight,
  MessageCircle,
  Globe,
  Shield,
  Heart
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    { name: 'Web Development', href: '#web-dev' },
    { name: 'Mobile Apps', href: '#mobile' },
    { name: 'UI/UX Design', href: '#ui-ux' },
    { name: 'E-commerce', href: '#ecommerce' },
    { name: 'Cloud Solutions', href: '#cloud' },
    { name: 'Consultation', href: '#consultation' }
  ];

  const company = [
    { name: 'About Us', href: '#about' },
    { name: 'Our Team', href: '#team' },
    { name: 'Careers', href: '#careers' },
    { name: 'Blog', href: '#blog' },
    { name: 'Case Studies', href: '#cases' },
    { name: 'Testimonials', href: '#testimonials' }
  ];

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:text-blue-400' },
    { name: 'Facebook', icon: Facebook, href: '#', color: 'hover:text-blue-600' },
    { name: 'Instagram', icon: Instagram, href: '#', color: 'hover:text-pink-500' },
    { name: 'LinkedIn', icon: Linkedin, href: '#', color: 'hover:text-blue-700' },
    { name: 'GitHub', icon: Github, href: '#', color: 'hover:text-gray-700' }
  ];

  const contactInfo = [
    { icon: Phone, text: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { icon: Mail, text: 'hello@techinnovate.com', href: 'mailto:hello@techinnovate.com' },
    { icon: MapPin, text: '123 Tech Avenue, New York, NY 10001', href: '#' },
    { icon: Globe, text: 'www.techinnovate.com', href: 'https://techinnovate.com' }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        {/* Gradient Orbs */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="py-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={footerVariants}
          >
            <div className="grid lg:grid-cols-2 gap-12 mb-12">
              {/* Brand & Newsletter Section */}
              <div className="space-y-6">
                {/* Logo */}
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-600 rounded-xl">
                    <Rocket className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Anop </h3>
                    <p className="text-gray-400 text-sm">Solutions</p>
                  </div>
                </div>

                <p className="text-gray-300 text-lg leading-relaxed max-w-md">
                  Transforming businesses through innovative digital solutions. 
                  We create experiences that drive growth and deliver results.
                </p>

                {/* Newsletter Subscription */}
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Stay Updated
                  </h4>
                  <p className="text-gray-400 text-sm mb-4">
                    Subscribe to our newsletter for the latest updates and insights.
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:bg-white/10 focus:border-blue-500 transition-all duration-200"
                    />
                    <motion.button
                      className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-300 flex items-center gap-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Subscribe
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Links Grid */}
              <div className="grid sm:grid-cols-3 gap-8">
                {/* Quick Links */}
                <div>
                  <h4 className="text-white font-semibold mb-4 text-lg">Quick Links</h4>
                  <ul className="space-y-3">
                    {quickLinks.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                        >
                          <div className="w-1 h-1 bg-blue-500 rounded-full group-hover:scale-125 transition-transform duration-200"></div>
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Services */}
                {/* <div>
                  <h4 className="text-white font-semibold mb-4 text-lg">Services</h4>
                  <ul className="space-y-3">
                    {services.map((service) => (
                      <li key={service.name}>
                        <a
                          href={service.href}
                          className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                        >
                          <div className="w-1 h-1 bg-green-500 rounded-full group-hover:scale-125 transition-transform duration-200"></div>
                          {service.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div> */}

                {/* Company */}
                <div>
                  <h4 className="text-white font-semibold mb-4 text-lg">Company</h4>
                  <ul className="space-y-3">
                    {company.map((item) => (
                      <li key={item.name}>
                        <a
                          href={item.href}
                          className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                        >
                          <div className="w-1 h-1 bg-purple-500 rounded-full group-hover:scale-125 transition-transform duration-200"></div>
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact & Social Section */}
            
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4">
              {/* Copyright */}
              <div className="text-gray-400 text-sm flex items-center gap-2">
                <span>© {currentYear} Anop Solutions. All rights reserved.</span>
                <span className="text-white/30">•</span>
                {/* <span>Made with <Heart className="w-3 h-3 text-red-400 inline" /> by TechInnovate Team</span> */}
              </div>

              {/* Legal Links */}
              <div className="flex items-center gap-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating CTA */}
      {/* <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ opacity: 0, scale: 0, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1, type: "spring" }}
      >
        <motion.a
          href="#contact"
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-2xl shadow-2xl border border-white/20 backdrop-blur-sm flex items-center gap-3 group hover:shadow-3xl transition-all duration-300"
          whileHover={{ 
            scale: 1.05,
            y: -2
          }}
          whileTap={{ scale: 0.95 }}
        >
          <MessageCircle className="w-5 h-5" />
          <span className="font-semibold">Start Project</span>
        </motion.a>
      </motion.div> */}
    </footer>
  );
};

export default Footer;