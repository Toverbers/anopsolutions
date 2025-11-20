import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Code, 
  Smartphone, 
  ShoppingCart, 
  Palette, 
  Cloud, 
  Database, 
  Shield, 
  Zap,
  ArrowRight,
  CheckCircle,
  Star,
  Users,
  Target,
  Rocket,
  Globe,
  Server,
  Cpu
} from 'lucide-react';

const Services = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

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

  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies for optimal performance and scalability.',
      features: ['React & Next.js', 'Node.js Backend', 'Responsive Design', 'API Integration'],
      price: 'From £10,000',
      duration: '4-8 weeks',
      color: 'blue',
      popular: false
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile apps that deliver exceptional user experiences.',
      features: ['iOS & Android', 'React Native', 'Flutter', 'App Store Deployment'],
      price: 'From £11,500',
      duration: '6-12 weeks',
      color: 'green',
      popular: true
    },
    {
      icon: ShoppingCart,
      title: 'E-commerce Solutions',
      description: 'Complete online store development with secure payment integration and inventory management.',
      features: ['Shopify/WordPress', 'Payment Gateways', 'Inventory System', 'SEO Optimization'],
      price: 'From £10,000',
      duration: '3-6 weeks',
      color: 'yellow',
      popular: false
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive designs that enhance user engagement and drive conversions.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
      price: 'From £4,500',
      duration: '2-4 weeks',
      color: 'purple',
      popular: false
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services for modern businesses.',
      features: ['AWS & Azure', 'Cloud Migration', 'DevOps Setup', '24/7 Monitoring'],
      price: 'From £8,000',
      duration: '4-8 weeks',
      color: 'cyan',
      popular: false
    },
    {
      icon: Database,
      title: 'Database Management',
      description: 'Optimized database solutions for performance, security, and scalability.',
      features: ['Database Design', 'Performance Tuning', 'Backup Solutions', 'Security'],
      price: 'From £6,500',
      duration: '2-4 weeks',
      color: 'orange',
      popular: false
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We analyze your requirements and create a detailed project roadmap.',
      icon: Target
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      description: 'We design intuitive interfaces and create interactive prototypes.',
      icon: Palette
    },
    {
      step: '03',
      title: 'Development',
      description: 'Our team builds your solution using best practices and modern technologies.',
      icon: Code
    },
    {
      step: '04',
      title: 'Testing & Launch',
      description: 'Rigorous testing ensures quality before we deploy your solution.',
      icon: Rocket
    },
    {
      step: '05',
      title: 'Support & Maintenance',
      description: 'Ongoing support to keep your solution running smoothly.',
      icon: Shield
    }
  ];

  const technologies = [
    { name: 'React & Next.js', icon: Zap },
    { name: 'Node.js', icon: Server },
    { name: 'TypeScript', icon: Code },
    { name: 'AWS & Azure', icon: Cloud },
    { name: 'MongoDB', icon: Database },
    { name: 'Flutter', icon: Smartphone },
    { name: 'Figma', icon: Palette },
    { name: 'Docker', icon: Cpu }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', gradient: 'from-blue-500 to-blue-600' },
      green: { bg: 'bg-green-100', text: 'text-green-600', gradient: 'from-green-500 to-green-600' },
      yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600', gradient: 'from-yellow-500 to-yellow-600' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600', gradient: 'from-purple-500 to-purple-600' },
      cyan: { bg: 'bg-cyan-100', text: 'text-cyan-600', gradient: 'from-cyan-500 to-cyan-600' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600', gradient: 'from-orange-500 to-orange-600' }
    };
    return colors[color] || colors.blue;
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-white to-blue-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-100 rounded-full opacity-10 blur-3xl"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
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
              <Zap className="w-4 h-4" />
              <span>Our Services</span>
            </motion.div>
            
            <motion.h2
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
            >
              Comprehensive
              <span className="text-blue-600 block">Digital Solutions</span>
            </motion.h2>
            
            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              We offer end-to-end digital services to transform your business, from initial 
              concept to deployment and ongoing support.
            </motion.p>
          </div>

          {/* Services Grid */}
          <motion.div variants={itemVariants} className="mb-20">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const IconComponent = service.icon;
                const colorClasses = getColorClasses(service.color);
                
                return (
                  <motion.div
                    key={service.title}
                    className={`bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden group hover:shadow-2xl transition-all duration-500 ${
                      service.popular ? 'ring-2 ring-yellow-400 relative' : ''
                    }`}
                    whileHover={{ 
                      scale: 1.02,
                      y: -10 
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {service.popular && (
                      <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        Most Popular
                      </div>
                    )}
                    
                    <div className={`p-8 ${service.popular ? 'pt-12' : ''}`}>
                      {/* Service Icon */}
                      <div className={`w-16 h-16 ${colorClasses.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className={`w-8 h-8 ${colorClasses.text}`} />
                      </div>

                      {/* Service Title & Description */}
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                      {/* Features List */}
                      <div className="space-y-3 mb-6">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                            <span className="text-gray-700 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Price & Duration */}
                      <div className="flex justify-between items-center mb-6">
                        <div>
                          <span className="text-2xl font-bold text-gray-900">{service.price}</span>
                        </div>
                        <div className="text-sm text-gray-500">{service.duration}</div>
                      </div>

                      {/* CTA Button */}
                      <button className={`w-full bg-gradient-to-r ${colorClasses.gradient} text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group/btn`}>
                        Get Started
                        <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-300" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Process Section */}
          <motion.div variants={itemVariants} className="mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Development Process</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We follow a structured approach to ensure every project is delivered on time and exceeds expectations.
              </p>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200 hidden lg:block"></div>
              
              <div className="space-y-12 lg:space-y-0">
                {process.map((step, index) => {
                  const IconComponent = step.icon;
                  const isEven = index % 2 === 0;
                  
                  return (
                    <motion.div
                      key={step.step}
                      className={`flex flex-col lg:flex-row items-center gap-8 ${
                        isEven ? 'lg:flex-row-reverse' : ''
                      }`}
                      whileHover={{ scale: 1.02 }}
                    >
                      {/* Content */}
                      <div className={`lg:w-1/2 ${isEven ? 'lg:text-right' : ''}`}>
                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                          <div className={`inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mb-3 ${isEven ? 'lg:ml-auto' : ''}`}>
                            <span>Step {step.step}</span>
                          </div>
                          <h4 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h4>
                          <p className="text-gray-600">{step.description}</p>
                        </div>
                      </div>

                      {/* Step Indicator */}
                      <div className="flex-shrink-0 relative">
                        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                          <IconComponent className="w-6 h-6" />
                        </div>
                      </div>

                      {/* Spacer for alternating sides */}
                      <div className="lg:w-1/2 hidden lg:block"></div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Technologies Section */}
          {/* <motion.div variants={itemVariants} className="mb-16">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Technologies We Use</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We work with modern technologies and frameworks to build scalable, high-performance solutions.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6">
              {technologies.map((tech, index) => {
                const IconComponent = tech.icon;
                return (
                  <motion.div
                    key={tech.name}
                    className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 text-center group hover:shadow-xl transition-all duration-300"
                    whileHover={{ 
                      scale: 1.1,
                      y: -5 
                    }}
                  >
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-600 transition-colors duration-300">
                      <IconComponent className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{tech.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div> */}

          {/* CTA Section */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-12 text-center text-white shadow-2xl"
          >
            <h3 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h3>
            <p className="text-blue-200 text-xl mb-8 max-w-2xl mx-auto">
              Let's discuss your ideas and create something amazing together. Get a free consultation today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-300 flex items-center justify-center gap-2 group">
                Start Your Project
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              
              <button className="bg-transparent border border-white/30 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors duration-300 flex items-center justify-center gap-2">
                <Users className="w-5 h-5" />
                Schedule Call
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;