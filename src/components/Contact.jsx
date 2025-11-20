import { motion, AnimatePresence} from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageCircle,
  Send,
  User,
  Building,
  Calendar,
  ArrowRight,
  CheckCircle,
  Zap,
  Globe,
  Clock,
  Sparkles
} from 'lucide-react';

const Contact = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState('contact');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.8
      }
    }
  };

  const itemVariants = {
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

  const contactCards = [
    {
      icon: Phone,
      title: 'Call Us',
      description: 'Mon-Fri, 9AM-6PM EST',
      value: '+1 (555) 123-4567',
      action: 'Call Now',
      gradient: 'from-blue-500 to-cyan-500',
      delay: 0
    },
    {
      icon: Mail,
      title: 'Email Us',
      description: '24/7 Support',
      value: 'hello@techinnovate.com',
      action: 'Send Email',
      gradient: 'from-purple-500 to-pink-500',
      delay: 0.1
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Instant Response',
      value: 'Start Chat',
      action: 'Chat Now',
      gradient: 'from-green-500 to-emerald-500',
      delay: 0.2
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      description: 'New York Office',
      value: '123 Tech Avenue, NY',
      action: 'Get Directions',
      gradient: 'from-orange-500 to-red-500',
      delay: 0.3
    }
  ];

  const services = [
    'Web Development',
    'Mobile Apps',
    'UI/UX Design',
    'E-commerce',
    'Cloud Solutions',
    'Consultation'
  ];

  const stats = [
    { value: '24h', label: 'Avg. Response Time' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '50+', label: 'Projects Completed' },
    { value: '15+', label: 'Countries Served' }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        service: '',
        message: ''
      });
    }, 5000);
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]"></div>
        
        {/* Floating Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-4 h-4 bg-blue-400 rounded-full opacity-40"
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-3/4 right-1/3 w-6 h-6 bg-purple-400 rounded-full opacity-30"
          animate={{
            y: [20, -20, 20],
            x: [10, -10, 10],
            scale: [1.5, 1, 1.5]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-2/3 w-3 h-3 bg-cyan-400 rounded-full opacity-50"
          animate={{
            y: [-15, 15, -15],
            x: [15, -15, 15],
            scale: [1, 1.3, 1]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        {/* Gradient Blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          {/* Header Section */}
          <div className="text-center mb-16">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-2xl text-sm font-medium mb-6 border border-white/20"
            >
              <Sparkles className="w-4 h-4" />
              <span>Let's Work Together</span>
            </motion.div>
            
            <motion.h2
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
            >
              Ready to
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent block">Start Your Project?</span>
            </motion.h2>
            
            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            >
              Let's discuss your project and bring your ideas to life. We're here to help you succeed.
            </motion.p>
          </div>

          {/* Stats Bar */}
          <motion.div variants={itemVariants} className="flex justify-center mb-12">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <div className="flex flex-wrap justify-center gap-8">
                {stats.map((stat, index) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-1 gap-12 items-start">
            {/* Contact Cards */}
            {/* <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {contactCards.map((card, index) => {
                  const IconComponent = card.icon;
                  return (
                    <motion.div
                      key={card.title}
                      className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-500 group cursor-pointer"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: card.delay }}
                      whileHover={{ 
                        scale: 1.05,
                        y: -5,
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }}
                    >
                      <div className={`w-12 h-12 bg-gradient-to-r ${card.gradient} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      
                      <h4 className="text-white font-semibold mb-2">{card.title}</h4>
                      <p className="text-gray-400 text-sm mb-3">{card.description}</p>
                      <p className="text-white font-medium mb-4">{card.value}</p>
                      
                      <button className="w-full bg-white/10 hover:bg-white/20 text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 group-hover:bg-white/30">
                        {card.action}
                      </button>
                    </motion.div>
                  );
                })}
              </div>

              
              <motion.div
                className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-md rounded-2xl p-6 border border-white/10"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  <h4 className="text-white font-semibold">Quick Response Guarantee</h4>
                </div>
                <p className="text-gray-300 text-sm">
                  We respond to all inquiries within 24 hours. For urgent matters, use our live chat or call us directly.
                </p>
              </motion.div>
            </motion.div> */}

            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10">
                <div className="flex gap-4 mb-6">
                  <button
                    onClick={() => setActiveTab('contact')}
                    className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
                      activeTab === 'contact'
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-white/5 text-gray-300 hover:bg-white/10'
                    }`}
                  >
                    Contact Form
                  </button>
                  <button
                    onClick={() => setActiveTab('meeting')}
                    className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
                      activeTab === 'meeting'
                        ? 'bg-yellow-600 text-white shadow-lg'
                        : 'bg-white/5 text-gray-300 hover:bg-white/10'
                    }`}
                  >
                    Book Meeting
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === 'contact' ? (
                    <motion.div
                      key="contact"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      {isSubmitted ? (
                        <motion.div
                          className="text-center py-12"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                        >
                          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle className="w-8 h-8 text-white" />
                          </div>
                          <h4 className="text-2xl font-bold text-white mb-2">Message Sent!</h4>
                          <p className="text-gray-300 mb-6">
                            Thank you for reaching out. We'll contact you within 24 hours.
                          </p>
                          <motion.button
                            className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setIsSubmitted(false)}
                          >
                            Send Another Message
                          </motion.button>
                        </motion.div>
                      ) : (
                        <motion.form
                          onSubmit={handleSubmit}
                          className="space-y-6"
                          initial={{ opacity: 1 }}
                        >
                          <div className="grid md:grid-cols-2 gap-6">
                            <div>
                              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                                <User className="w-4 h-4" />
                                Your Name *
                              </label>
                              <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:bg-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                                placeholder="John Doe"
                              />
                            </div>
                            
                            <div>
                              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                                <Mail className="w-4 h-4" />
                                Email Address *
                              </label>
                              <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:bg-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                                placeholder="john@company.com"
                              />
                            </div>
                          </div>

                          <div className="grid md:grid-cols-2 gap-6">
                            <div>
                              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                                <Building className="w-4 h-4" />
                                Company
                              </label>
                              <input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:bg-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                                placeholder="Your Company"
                              />
                            </div>
                            
                            <div>
                              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                                <Zap className="w-4 h-4" />
                                Service Needed
                              </label>
                              <select
                                name="service"
                                value={formData.service}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:bg-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                              >
                                <option value="" className="bg-gray-800">Select a service</option>
                                {services.map(service => (
                                  <option key={service} value={service} className="bg-gray-800">{service}</option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                              <MessageCircle className="w-4 h-4" />
                              Project Details *
                            </label>
                            <textarea
                              name="message"
                              value={formData.message}
                              onChange={handleInputChange}
                              required
                              rows={5}
                              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:bg-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 resize-none"
                              placeholder="Tell us about your project goals, timeline, and any specific requirements..."
                            />
                          </div>

                          <motion.button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 transition-all duration-300 flex items-center justify-center gap-3 group shadow-lg"
                            whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            {isSubmitting ? (
                              <>
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                Sending Message...
                              </>
                            ) : (
                              <>
                                <Send className="w-5 h-5" />
                                Send Message
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                              </>
                            )}
                          </motion.button>
                        </motion.form>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="meeting"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="text-center py-12"
                    >
                      <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calendar className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="text-2xl font-bold text-white mb-2">Schedule a Meeting</h4>
                      <p className="text-gray-300 mb-6">
                        Book a 30-minute free consultation with our experts to discuss your project.
                      </p>
                      <motion.button
                        className="bg-linear-to-r from-yellow-700 to-yellow-200 text-white px-8 py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center justify-center gap-3 mx-auto group"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Calendar className="w-5 h-5" />
                        View Available Slots
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Global Presence */}
          <motion.div variants={itemVariants} className="text-center mt-16">
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm text-gray-300 px-6 py-3 rounded-2xl border border-white/10">
              <Globe className="w-4 h-4" />
              <span>Serving clients worldwide from our offices in New York, San Francisco, and London</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;