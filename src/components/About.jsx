import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Users, Target, Award, Globe, Zap, Shield, CheckCircle, Play, ArrowRight } from 'lucide-react';

const About = () => {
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

  const stats = [
    { number: '5+', label: 'Years Experience', icon: Award },
    { number: '250+', label: 'Projects Completed', icon: Zap },
    { number: '98%', label: 'Client Satisfaction', icon: Users },
    { number: '50+', label: 'Global Clients', icon: Globe }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Quality First',
      description: 'We never compromise on quality. Every project meets our highest standards before delivery.'
    },
    {
      icon: Zap,
      title: 'Innovation Driven',
      description: 'We stay ahead of tech trends to deliver cutting-edge solutions that give you competitive advantage.'
    },
    {
      icon: Users,
      title: 'Client Partnership',
      description: 'We work as an extension of your team, building long-term relationships based on trust and results.'
    }
  ];

  const features = [
    'Custom Web Development',
    'Mobile App Development',
    'E-commerce Solutions',
    'UI/UX Design',
    'Cloud Integration',
    'SEO Optimization',
    '24/7 Support',
    'Agile Methodology'
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white to-blue-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-72 h-72 bg-blue-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-yellow-100 rounded-full opacity-20 blur-3xl"></div>
        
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
              <Target className="w-4 h-4" />
              <span>About Our Agency</span>
            </motion.div>
            
            <motion.h2
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
            >
              Building The Future
              <span className="text-blue-600 block">Of Digital Innovation</span>
            </motion.h2>
            
            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              We are a passionate team of developers, designers, and strategists dedicated to 
              transforming businesses through cutting-edge digital solutions that drive real results.
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Left Content - Story */}
            <motion.div variants={itemVariants}>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h3>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2019, TechInnovate started as a small team of passionate developers 
                  with a vision to bridge the gap between innovative technology and business growth. 
                  Today, we've grown into a full-service digital agency serving clients worldwide.
                </p>
                <p>
                  Our journey has been fueled by our commitment to excellence and our belief that 
                  every business deserves access to world-class digital solutions. We combine 
                  technical expertise with creative thinking to deliver products that not only 
                  look beautiful but also perform exceptionally.
                </p>
                <p>
                  What sets us apart is our collaborative approach. We don't just build what you 
                  ask for—we partner with you to understand your business goals and create 
                  solutions that drive measurable success.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 mt-8">
                {stats.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      className="text-center p-4 bg-white rounded-2xl shadow-lg border border-gray-100"
                      whileHover={{ 
                        scale: 1.05,
                        y: -5 
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="flex justify-center mb-2">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <IconComponent className="w-5 h-5 text-blue-600" />
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Right Content - Visual */}
            <motion.div
              variants={itemVariants}
              className="relative"
            >
              {/* Main Image/Graphic */}
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-8 text-white shadow-2xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Innovation in Action</h4>
                      <p className="text-blue-200 text-sm">See how we transform ideas into reality</p>
                    </div>
                  </div>
                  
                  {/* Animated Elements */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-200">Digital Transformation</span>
                      <span className="text-yellow-400">✓ Complete</span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-yellow-400 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ delay: 1, duration: 2 }}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between mt-6">
                      <span className="text-blue-200">Business Growth</span>
                      <span className="text-green-400">+150%</span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-green-400 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: "92%" }}
                        transition={{ delay: 1.5, duration: 2 }}
                      />
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div
                  className="absolute -top-4 -left-4 bg-white p-4 rounded-2xl shadow-lg border border-gray-200"
                  animate={{
                    y: [-5, 5, -5],
                    rotate: [0, 2, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Shield className="w-6 h-6 text-blue-600" />
                </motion.div>

                <motion.div
                  className="absolute -bottom-6 -right-6 bg-yellow-400 p-4 rounded-2xl shadow-lg"
                  animate={{
                    y: [5, -5, 5],
                    rotate: [0, -2, 0]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                >
                  <Award className="w-6 h-6 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Values Section */}
          <motion.div variants={itemVariants} className="mb-20">
            <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Core Values</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <motion.div
                    key={value.title}
                    className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 text-center"
                    whileHover={{ 
                      scale: 1.05,
                      y: -10 
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex justify-center mb-4">
                      <div className="p-3 bg-blue-100 rounded-2xl">
                        <IconComponent className="w-8 h-8 text-blue-600" />
                      </div>
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Features & CTA */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Features List */}
            <motion.div variants={itemVariants}>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Why Choose Us?</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We combine technical expertise with creative thinking to deliver solutions 
                that not only meet but exceed your expectations.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:shadow-md transition-all duration-200"
                    whileHover={{ x: 5 }}
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA Card */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-8 text-white shadow-2xl"
            >
              <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
              <p className="text-blue-200 mb-6 leading-relaxed">
                Let's discuss how we can help transform your business with innovative digital solutions.
              </p>
              
              <div className="space-y-4">
                <button className="w-full bg-white text-blue-600 py-3 px-6 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-300 flex items-center justify-center gap-2 group">
                  Get Free Consultation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
                
                {/* <button className="w-full bg-transparent border border-white/30 text-white py-3 px-6 rounded-lg font-semibold hover:bg-white/10 transition-colors duration-300 flex items-center justify-center gap-2 group">
                  <Play className="w-5 h-5" />
                  Watch Our Story
                </button> */}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;