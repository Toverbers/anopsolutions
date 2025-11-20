import { motion } from 'framer-motion';
import { ChevronRight, Play, Star, Shield, Rocket, Smartphone, Globe, ShoppingCart, Database, Cloud, Code, Palette, Server } from 'lucide-react';

const HeroSection = () => {
  // Animation variants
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  // Service icons with their animations
  const serviceIcons = [
    { 
      icon: Globe, 
      name: "Web Design",
      color: "text-blue-500",
      bgColor: "bg-blue-100",
      size: 32,
      animation: {
        x: [-100, 100, -100],
        y: [50, -50, 50],
        rotate: [0, 180, 360],
        transition: {
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }
      }
    },
    { 
      icon: Smartphone, 
      name: "Mobile Development",
      color: "text-green-500",
      bgColor: "bg-green-100",
      size: 28,
      animation: {
        x: [100, -100, 100],
        y: [-30, 30, -30],
        rotate: [0, -180, -360],
        transition: {
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }
      }
    },
    { 
      icon: ShoppingCart, 
      name: "E-commerce",
      color: "text-yellow-500",
      bgColor: "bg-yellow-100",
      size: 30,
      animation: {
        x: [-80, 80, -80],
        y: [-60, 60, -60],
        scale: [1, 1.2, 1],
        transition: {
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    },
    { 
      icon: Database, 
      name: "Database",
      color: "text-purple-500",
      bgColor: "bg-purple-100",
      size: 34,
      animation: {
        x: [120, -120, 120],
        y: [40, -40, 40],
        rotate: [0, 90, 180, 270, 360],
        transition: {
          duration: 35,
          repeat: Infinity,
          ease: "linear"
        }
      }
    },
    { 
      icon: Cloud, 
      name: "Cloud Services",
      color: "text-cyan-500",
      bgColor: "bg-cyan-100",
      size: 36,
      animation: {
        x: [-120, 120, -120],
        y: [-20, 20, -20],
        transition: {
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    },
    { 
      icon: Code, 
      name: "Development",
      color: "text-red-500",
      bgColor: "bg-red-100",
      size: 26,
      animation: {
        x: [60, -60, 60],
        y: [-80, 80, -80],
        rotate: [0, -360, 0],
        transition: {
          duration: 22,
          repeat: Infinity,
          ease: "linear"
        }
      }
    },
    { 
      icon: Palette, 
      name: "UI/UX Design",
      color: "text-pink-500",
      bgColor: "bg-pink-100",
      size: 28,
      animation: {
        x: [-60, 60, -60],
        y: [70, -70, 70],
        scale: [1, 1.3, 1],
        transition: {
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    },
    { 
      icon: Server, 
      name: "DevOps",
      color: "text-orange-500",
      bgColor: "bg-orange-100",
      size: 30,
      animation: {
        x: [90, -90, 90],
        y: [-50, 50, -50],
        rotate: [0, 360, 0],
        transition: {
          duration: 32,
          repeat: Infinity,
          ease: "linear"
        }
      }
    }
  ];

  // Radial circles configuration
  const radialCircles = [
    { size: 400, opacity: 0.08, color: 'blue', delay: 0 },
    { size: 600, opacity: 0.06, color: 'blue', delay: 0.3 },
    { size: 800, opacity: 0.04, color: 'blue', delay: 0.6 },
    { size: 1000, opacity: 0.03, color: 'blue', delay: 0.9 },
    { size: 1200, opacity: 0.02, color: 'blue', delay: 1.2 },
    { size: 300, opacity: 0.07, color: 'yellow', delay: 0.1 },
    { size: 500, opacity: 0.05, color: 'yellow', delay: 0.4 },
    { size: 700, opacity: 0.04, color: 'yellow', delay: 0.7 },
    { size: 900, opacity: 0.03, color: 'yellow', delay: 1.0 },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50 relative overflow-hidden">
      {/* Radial Circles Background */}
      <div className="absolute inset-0">
        {/* Radial circles multiplying from bottom to top */}
        {radialCircles.map((circle, index) => (
          <motion.div
            key={index}
            className={`absolute left-1/2 -translate-x-1/2 rounded-full border ${
              circle.color === 'blue' 
                ? 'border-blue-300' 
                : 'border-yellow-300'
            }`}
            style={{
              width: circle.size,
              height: circle.size,
              bottom: `-${circle.size / 2}px`,
              opacity: circle.opacity,
            }}
            initial={{ 
              scale: 0,
              opacity: 0 
            }}
            animate={{ 
              scale: 1,
              opacity: circle.opacity
            }}
            transition={{
              duration: 2,
              delay: circle.delay,
              ease: "easeOut"
            }}
          />
        ))}

        {/* Additional animated radial waves */}
        {[0, 1, 2].map((index) => (
          <motion.div
            key={`wave-${index}`}
            className="absolute left-1/2 -translate-x-1/2 rounded-full border border-blue-400"
            style={{
              width: 1200,
              height: 1200,
              bottom: -600,
            }}
            initial={{ 
              scale: 0.8,
              opacity: 0.1 
            }}
            animate={{ 
              scale: [0.8, 1.2, 0.8],
              opacity: [0.1, 0.03, 0.1],
            }}
            transition={{
              duration: 8,
              delay: index * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Floating particles emerging from bottom */}
        {[...Array(12)].map((_, index) => (
          <motion.div
            key={`particle-${index}`}
            className={`absolute w-2 h-2 rounded-full ${
              index % 3 === 0 ? 'bg-yellow-400' : 'bg-blue-400'
            }`}
            style={{
              left: `${20 + (index * 6)}%`,
              bottom: '0%',
            }}
            initial={{ 
              y: 0, 
              opacity: 0,
              scale: 0 
            }}
            animate={{ 
              y: [-800, -1000],
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0.5],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              delay: Math.random() * 5,
              repeat: Infinity,
              ease: "easeOut"
            }}
          />
        ))}
      </div>

      {/* Animated Background Service Icons */}
      <div className="absolute inset-0">
        {/* Animated grid pattern */}
        <motion.div 
          className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"
          animate={{
            backgroundPosition: ['0px 0px', '60px 60px'],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        {/* Service Icons */}
        {serviceIcons.map((service, index) => {
          const IconComponent = service.icon;
          return (
            <motion.div
              key={service.name}
              className={`absolute ${service.bgColor} rounded-2xl p-3 shadow-lg border border-white/50 backdrop-blur-sm`}
              style={{
                left: `${15 + (index * 10) % 70}%`,
                top: `${20 + (index * 15) % 60}%`,
              }}
              animate={service.animation}
              whileHover={{ 
                scale: 1.2,
                transition: { duration: 0.3 }
              }}
            >
              <IconComponent 
                size={service.size} 
                className={service.color}
              />
            </motion.div>
          );
        })}

        {/* Additional smaller floating icons */}
        {serviceIcons.slice(0, 4).map((service, index) => {
          const IconComponent = service.icon;
          return (
            <motion.div
              key={`small-${service.name}`}
              className={`absolute ${service.bgColor} rounded-xl p-2 shadow-md border border-white/30 backdrop-blur-sm`}
              style={{
                left: `${5 + (index * 25) % 80}%`,
                top: `${10 + (index * 20) % 70}%`,
              }}
              animate={{
                x: [0, 50, 0],
                y: [0, -30, 0],
                rotate: [0, 180, 360],
                transition: {
                  duration: 20 + index * 2,
                  repeat: Infinity,
                  ease: "linear"
                }
              }}
            >
              <IconComponent 
                size={20} 
                className={service.color}
              />
            </motion.div>
          );
        })}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="min-h-screen flex items-center justify-between py-20">
          {/* Left Content */}
          <motion.div
            className="max-w-2xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="mt-5 inline-flex items-center gap-2 bg-white text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-lg border border-blue-100 backdrop-blur-sm"
            >
              <Star className="w-4 h-4" />
              <span>Trusted by 500+ companies worldwide</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight"
            >
              Transforming
              <span className="text-blue-600 block">Digital</span>
              <span className="text-yellow-500">Experiences</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg"
            >
              We build cutting-edge digital solutions that drive growth and innovation for forward-thinking businesses.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Start Your Project
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              
              <button className="bg-white text-gray-700 px-8 py-4 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all duration-300 flex items-center justify-center gap-2 group border border-gray-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </motion.div>

            {/* Services Quick View */}
            <motion.div
              variants={itemVariants}
              className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Our Services</h3>
              <div className="grid grid-cols-2 gap-3">
                {serviceIcons.slice(0, 4).map((service) => {
                  const IconComponent = service.icon;
                  return (
                    <div key={service.name} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className={`p-1 rounded-lg ${service.bgColor}`}>
                        <IconComponent size={16} className={service.color} />
                      </div>
                      <span>{service.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Visual */}
          <motion.div
            className="hidden lg:block relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {/* Main Card */}
            <div className="relative">
              <motion.div
                className="w-96 h-96 bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl shadow-2xl border border-blue-500"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Card Content */}
                <div className="absolute inset-0 p-8 text-white">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Rocket className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold">InnovatePro</div>
                      <div className="text-blue-200 text-sm">Dashboard v2.0</div>
                    </div>
                  </div>
                  
                  {/* Chart-like elements */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-200">Performance</span>
                      <span className="text-yellow-400">+42%</span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-yellow-400 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: "85%" }}
                        transition={{ delay: 1, duration: 1.5 }}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between mt-6">
                      <span className="text-blue-200">Growth</span>
                      <span className="text-green-400">+67%</span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-green-400 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: "67%" }}
                        transition={{ delay: 1.2, duration: 1.5 }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-lg border border-gray-200"
                animate={{
                  y: [-8, 8, -8],
                  rotate: [0, 3, 0]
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
                className="absolute -bottom-6 -left-6 bg-yellow-400 p-4 rounded-2xl shadow-lg"
                animate={{
                  y: [8, -8, 8],
                  rotate: [0, -3, 0]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                <Star className="w-6 h-6 text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        animate={{
          y: [0, 12, 0]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="w-6 h-10 border-2 border-blue-400 rounded-full flex justify-center backdrop-blur-sm bg-white/20">
          <motion.div
            className="w-1 h-3 bg-blue-600 rounded-full mt-2"
            animate={{
              y: [0, 16, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;