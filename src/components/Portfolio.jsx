import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect } from 'react';
import { 
  X, 
  ArrowLeft, 
  ArrowRight, 
  ExternalLink, 
  Github,
  Globe,
  Smartphone,
  Code,
  Palette,
  ShoppingCart,
  Zap,
  Filter
} from 'lucide-react';

const Portfolio = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedWork, setSelectedWork] = useState(null);
  const [currentWorkIndex, setCurrentWorkIndex] = useState(0);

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

  const categories = [
    { id: 'all', name: 'All Projects', count: 8 },
    { id: 'web', name: 'Web Development', count: 4 },
    { id: 'mobile', name: 'Mobile Apps', count: 2 },
    { id: 'ecommerce', name: 'E-commerce', count: 1 },
    { id: 'uiux', name: 'UI/UX Design', count: 1 }
  ];

  const portfolioItems = [
    {
      id: 1,
      title: 'Fintech Dashboard',
      category: 'web',
      description: 'A comprehensive financial dashboard for investment tracking and analytics.',
      fullDescription: 'Built a sophisticated financial dashboard with real-time data visualization, portfolio tracking, and advanced analytics. The platform processes millions of data points daily and provides actionable insights for investors.',
      image: '/d1.png',
      images: ['/d1.png', '/d2.png', '/d3.png'],
      technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
      features: ['Real-time Data', 'Service Application', 'Risk Assessment', 'Mobile Responsive'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example',
      results: [
        { metric: 'Performance Boost', value: '40%' },
        { metric: 'User Engagement', value: '65%' },
        { metric: 'Load Time', value: '1.2s' }
      ],
      client: 'De business Consulting',
      duration: '3 months',
      year: '2025'
    },
    {
      id: 2,
      title: 'Community health platform',
      category: 'web',
      description: 'Empowering Health, Transforming Lives.',
      fullDescription: 'Crowdfund life-saving treatments, access patient support services and recognize exceptional healthcare advocates through our platform.',
      image: '/p1.jpg',
      images: ['/p1.jpg', '/p2.png', 'p3.png'],
      technologies: ['React js', 'Node.js', 'MongoDb', 'Paystack'],
      features: ['AR Visualization', 'One-click Checkout', 'Personalized Feed', 'Push Notifications'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example',
      results: [
        { metric: 'Conversion Rate', value: '35%' },
        { metric: 'App Downloads', value: '50K+' },
        { metric: 'User Rating', value: '4.8★' }
      ],
      client: 'Patient.ng',
      duration: '6 months',
      year: '2025'
    },
    {
      id: 3,
      title: 'Digital Agency',
      category: 'web',
      description: 'The Intersection of Art, Design and Story Telling',
      fullDescription: 'Branding Agency seeking to amplify your brand’s voice in its industry, by distinguishing your brand with impeccable designs and excellent copies sure to captivate your target audience’s attention and keep them glued to your brand.',
      image: '/t1.png',
      images: ['/t1.png', '/t2.png', '/t3.png'],
      technologies: ['React.js', 'PostgreSQL', 'AWS'],
      features: ['Brand signature', 'Graphic Design', 'Content creation', 'Website Development'],
      liveUrl: 'https://example.com',
      results: [
        { metric: 'Patient Satisfaction', value: '94%' },
        { metric: 'Consultation Time', value: '-50%' },
        { metric: 'Platform Uptime', value: '99.9%' }
      ],
      client: 'The360creatives',
      duration: '2 months',
      year: '2025'
    },
    /* {
      id: 4,
      title: 'Fitness Tracking App',
      category: 'mobile',
      description: 'AI-powered fitness coach with personalized workout plans.',
      fullDescription: 'Built an intelligent fitness application that creates personalized workout routines, tracks progress with AI, and provides real-time form correction using computer vision.',
      image: '/api/placeholder/600/400',
      images: ['/api/placeholder/800/500', '/api/placeholder/800/500'],
      technologies: ['Flutter', 'TensorFlow', 'Firebase', 'Google Fit API'],
      features: ['AI Workouts', 'Form Correction', 'Progress Tracking', 'Social Features'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example',
      results: [
        { metric: 'User Retention', value: '85%' },
        { metric: 'Workout Completion', value: '78%' },
        { metric: 'App Store Rating', value: '4.9★' }
      ],
      client: 'FitAI',
      duration: '6 months',
      year: '2023'
    },
    {
      id: 5,
      title: 'Luxury E-commerce Store',
      category: 'ecommerce',
      description: 'High-end fashion e-commerce with virtual try-on features.',
      fullDescription: 'Designed and developed a luxury fashion platform with virtual try-on capabilities, personalized styling recommendations, and seamless international shipping integration.',
      image: '/api/placeholder/600/400',
      images: ['/api/placeholder/800/500', '/api/placeholder/800/500'],
      technologies: ['Shopify Plus', 'React', 'Three.js', 'Stripe'],
      features: ['Virtual Try-on', 'Personal Stylist', 'Global Shipping', 'AR View'],
      liveUrl: 'https://example.com',
      results: [
        { metric: 'Sales Increase', value: '120%' },
        { metric: 'Average Order Value', value: '$280' },
        { metric: 'Return Rate', value: '-40%' }
      ],
      client: 'EliteFashion',
      duration: '3 months',
      year: '2023'
    },
    {
      id: 6,
      title: 'Project Management Tool',
      category: 'web',
      description: 'Collaborative project management platform for remote teams.',
      fullDescription: 'Developed a comprehensive project management solution with real-time collaboration, time tracking, resource management, and advanced reporting features.',
      image: '/api/placeholder/600/400',
      images: ['/api/placeholder/800/500', '/api/placeholder/800/500'],
      technologies: ['Vue.js', 'Socket.io', 'MongoDB', 'Node.js'],
      features: ['Real-time Collaboration', 'Time Tracking', 'Resource Management', 'Advanced Analytics'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example',
      results: [
        { metric: 'Team Productivity', value: '45%' },
        { metric: 'Project Delivery', value: '98%' },
        { metric: 'User Adoption', value: '90%' }
      ],
      client: 'TeamFlow',
      duration: '4 months',
      year: '2023'
    },
    {
      id: 7,
      title: 'Travel Booking Platform',
      category: 'web',
      description: 'All-in-one travel booking experience with AI recommendations.',
      fullDescription: 'Created a comprehensive travel platform that combines flight, hotel, and activity bookings with AI-powered personalized recommendations and seamless payment processing.',
      image: '/api/placeholder/600/400',
      images: ['/api/placeholder/800/500', '/api/placeholder/800/500'],
      technologies: ['React', 'Python', 'Redis', 'Payment APIs'],
      features: ['AI Recommendations', 'Multi-booking', 'Price Alerts', 'Travel Insurance'],
      liveUrl: 'https://example.com',
      results: [
        { metric: 'Booking Conversion', value: '28%' },
        { metric: 'Customer Satisfaction', value: '4.7★' },
        { metric: 'Repeat Customers', value: '65%' }
      ],
      client: 'Wanderlust',
      duration: '5 months',
      year: '2022'
    }, */
    {
      id: 8,
      title: 'Fintech Law Firm Web portal',
      category: 'uiux',
      description: 'Complete UI/UX redesign for modern Fintech experience.',
      fullDescription: 'Redesigned the entire user experience for a law firm application, focusing on accessibility, security, and modern design principles while maintaining regulatory compliance.',
      image: '/d1.png',
      images: ['/d1.png', '/d2.png'],
      technologies: ['Figma', 'Adobe XD', 'Adobe Photoshop', ],
      features: ['Modern UI', 'Enhanced Security', 'Accessibility', 'Dark Mode'],
      liveUrl: 'https://example.com',
      results: [
        { metric: 'User Satisfaction', value: '+60%' },
        { metric: 'Task Completion', value: '92%' },
        { metric: 'Error Rate', value: '-75%' }
      ],
      client: 'SecureBank',
      duration: '2 months',
      year: '2022'
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  const openWorkModal = (work, index) => {
    setSelectedWork(work);
    setCurrentWorkIndex(portfolioItems.findIndex(item => item.id === work.id));
  };

  const closeWorkModal = () => {
    setSelectedWork(null);
    setCurrentWorkIndex(0);
  };

  const navigateWork = (direction) => {
    const currentIndex = portfolioItems.findIndex(item => item.id === selectedWork.id);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % portfolioItems.length;
    } else {
      newIndex = (currentIndex - 1 + portfolioItems.length) % portfolioItems.length;
    }
    
    setSelectedWork(portfolioItems[newIndex]);
    setCurrentWorkIndex(newIndex);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedWork) return;
      
      if (e.key === 'Escape') closeWorkModal();
      if (e.key === 'ArrowRight') navigateWork('next');
      if (e.key === 'ArrowLeft') navigateWork('prev');
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedWork]);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'web': return <Globe className="w-4 h-4" />;
      case 'mobile': return <Smartphone className="w-4 h-4" />;
      case 'ecommerce': return <ShoppingCart className="w-4 h-4" />;
      case 'uiux': return <Palette className="w-4 h-4" />;
      default: return <Code className="w-4 h-4" />;
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-br from-white to-gray-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-72 h-72 bg-blue-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-100 rounded-full opacity-10 blur-3xl"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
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
              className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <Filter className="w-4 h-4" />
              <span>Our Portfolio</span>
            </motion.div>
            
            <motion.h2
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
            >
              Featured
              <span className="text-blue-600 block">Work</span>
            </motion.h2>
            
            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              Explore our latest projects and see how we've helped businesses transform 
              their digital presence with innovative solutions.
            </motion.p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Vertical Tabs */}
            <motion.div
              variants={itemVariants}
              className="lg:w-1/4"
            >
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 ${
                        activeCategory === category.id
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {getCategoryIcon(category.id)}
                        <span className="font-medium">{category.name}</span>
                      </div>
                      {/* <span className={`px-2 py-1 rounded-full text-xs ${
                        activeCategory === category.id
                          ? 'bg-white text-blue-600'
                          : 'bg-gray-200 text-gray-700'
                      }`}>
                        {category.count}
                      </span> */}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Portfolio Grid */}
            <motion.div
              variants={itemVariants}
              className="lg:w-3/4"
            >
              <div className="grid md:grid-cols-2 gap-6">
                {filteredItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden group cursor-pointer"
                    whileHover={{ 
                      scale: 1.02,
                      y: -5 
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                    onClick={() => openWorkModal(item, index)}
                  >
                    {/* Project Image */}
                    <div className="relative overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                      
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700 flex items-center gap-1">
                        {getCategoryIcon(item.category)}
                        {categories.find(cat => cat.id === item.category)?.name}
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">{item.description}</p>
                      
                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.technologies.slice(0, 3).map((tech, idx) => (
                          <span 
                            key={idx}
                            className="px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                        {item.technologies.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-medium">
                            +{item.technologies.length - 3}
                          </span>
                        )}
                      </div>

                      {/* Results Preview */}
                      <div className="flex justify-between items-center text-sm text-gray-500">
                        <span>{item.client}</span>
                        <span>{item.year}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Work Detail Modal */}
      <AnimatePresence>
        {selectedWork && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeWorkModal}
            />
            
            {/* Modal */}
            <motion.div
              className="fixed inset-4 lg:inset-20 z-50 flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
                {/* Modal Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      {getCategoryIcon(selectedWork.category)}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{selectedWork.title}</h3>
                      <p className="text-gray-600">{selectedWork.client} • {selectedWork.year}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {/* Navigation Buttons */}
                    <button
                      onClick={() => navigateWork('prev')}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => navigateWork('next')}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    <button
                      onClick={closeWorkModal}
                      className="p-2 bg-yellow-500 text-black hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="flex-1 overflow-y-auto">
                  <div className="grid lg:grid-cols-2 gap-8 p-6">
                    {/* Images */}
                    <div className="space-y-4">
                      <div className="rounded-2xl overflow-hidden">
                        <img 
                          src={selectedWork.images[0]} 
                          alt={selectedWork.title}
                          className="w-full h-64 object-cover"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        {selectedWork.images.slice(1).map((image, index) => (
                          <div key={index} className="rounded-xl overflow-hidden">
                            <img 
                              src={image} 
                              alt={`${selectedWork.title} ${index + 2}`}
                              className="w-full h-32 object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-3">Project Overview</h4>
                        <p className="text-gray-600 leading-relaxed">{selectedWork.fullDescription}</p>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-3">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedWork.technologies.map((tech, index) => (
                            <span 
                              key={index}
                              className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Features */}
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-3">Key Features</h4>
                        <div className="grid gap-2">
                          {selectedWork.features.map((feature, index) => (
                            <div key={index} className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Results */}
                      {/* <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-3">Results Achieved</h4>
                        <div className="grid grid-cols-3 gap-4">
                          {selectedWork.results.map((result, index) => (
                            <div key={index} className="text-center p-3 bg-gray-50 rounded-xl">
                              <div className="text-2xl font-bold text-blue-600">{result.value}</div>
                              <div className="text-sm text-gray-600">{result.metric}</div>
                            </div>
                          ))}
                        </div>
                      </div> */}

                      {/* Project Info */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h5 className="font-semibold text-gray-900 mb-1">Client</h5>
                          <p className="text-gray-600">{selectedWork.client}</p>
                        </div>
                        <div>
                          <h5 className="font-semibold text-gray-900 mb-1">Duration</h5>
                          <p className="text-gray-600">{selectedWork.duration}</p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      {/* <div className="flex gap-3 pt-4">
                        {selectedWork.liveUrl && (
                          <a
                            href={selectedWork.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                          </a>
                        )}
                        {selectedWork.githubUrl && (
                          <a
                            href={selectedWork.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors"
                          >
                            <Github className="w-4 h-4" />
                            View Code
                          </a>
                        )}
                      </div> */}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;