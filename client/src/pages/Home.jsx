import React, { useState, useEffect, useRef } from "react";
import banner1 from "../assets/banner.jpg";
import banner2 from "../assets/pic4.webp";
import banner3 from "../assets/pic3.webp"; 
import banner4 from "../assets/pic5.webp";
import banner5 from "../assets/pic6.jpg";
import banner6 from "../assets/pic7.webp";
import { useSelector } from "react-redux";
import { valideURLConvert } from "../utils/valideURLConvert";
import { useNavigate } from "react-router-dom";
import CategoryWiseProductDisplay from "../components/CategoryWiseProductDisplay";
import { motion, AnimatePresence } from "framer-motion";

// 1. Fixed Imports: Using strictly standard FA icons supported in all versions
import { 
  FaArrowRight, 
  FaChevronLeft, 
  FaChevronRight, 
  FaShoppingBag, 
  FaMagic,       // Safe alternative for Sparkles
  FaTruck, 
  FaShieldAlt, 
  FaHeadphones,  // Safe alternative for Headset
  FaStar,
  FaQuoteLeft 
} from "react-icons/fa";

const Home = () => {
  const loadingCategory = useSelector((state) => state.product.loadingCategory);
  const categoryData = useSelector((state) => state.product.allCategory);
  const subCategoryData = useSelector((state) => state.product.allSubCategory);
  const navigate = useNavigate();

  const [currentBanner, setCurrentBanner] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const banners = [banner1, banner2, banner3, banner4, banner5, banner6];
  const carouselRef = useRef(null);

  // 🌀 Auto-slide carousel with pause on hover
  useEffect(() => {
    if (isHovered) return;
    
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isHovered, banners.length]);

  const handleRedirectProductListpage = (id, cat) => {
    const subcategory = subCategoryData.find((sub) =>
      sub.category?.some((c) => c._id === id)
    );

    if (!subcategory) {
      navigate(`/category/${valideURLConvert(cat)}-${id}`);
      return;
    }

    const url = `/${valideURLConvert(cat)}-${id}/${valideURLConvert(
      subcategory.name
    )}-${subcategory._id}`;
    navigate(url);
  };

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  };

  // 2. Features list updated with safe icons
  const features = [
    { icon: FaTruck, title: "Free Delivery", description: "On orders above ₹500", color: "from-blue-500 to-cyan-500" },
    { icon: FaShieldAlt, title: "100% Genuine", description: "Authentic products", color: "from-emerald-500 to-green-500" },
    { icon: FaHeadphones, title: "24/7 Support", description: "Always here to help", color: "from-purple-500 to-pink-500" },
    { icon: FaMagic, title: "Best Prices", description: "Great deals daily", color: "from-orange-500 to-amber-500" },
  ];

  // Testimonials
  const testimonials = [
    { name: "Amit Sharma", role: "Customer", text: "Excellent service and genuine products. Highly recommended!", rating: 5 },
    { name: "Priya Patel", role: "Customer", text: "Fast delivery and great prices. Very satisfied with PharmaShare.", rating: 5 },
    { name: "Rajesh Kumar", role: "Customer", text: "Best platform for medicines. Trustworthy and reliable.", rating: 5 },
  ];

  return (
    <section className="bg-[#040431] min-h-screen pb-16 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-40 left-10 w-72 h-72 bg-purple-600 opacity-10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-80 right-10 w-96 h-96 bg-blue-600 opacity-10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-40 left-1/4 w-64 h-64 bg-pink-600 opacity-5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-emerald-600 opacity-5 rounded-full blur-3xl pointer-events-none"></div>

      {/* 🖼️ Premium Banner Carousel */}
      <div className="container mx-auto px-4 pt-6 relative z-10 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="overflow-hidden rounded-[2rem] shadow-2xl relative group cursor-pointer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Main Banner */}
          <div className="relative overflow-hidden aspect-[16/9] md:aspect-[21/9] lg:aspect-[2.5/1] max-h-[550px] min-h-[250px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentBanner}
                src={banners[currentBanner]}
                alt={`Banner ${currentBanner + 1}`}
                initial={{ opacity: 0, scale: 1.15, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </AnimatePresence>
            
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"></div>
            
            {/* Banner text overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 lg:p-14">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <span className="inline-block bg-white/20 backdrop-blur-md border border-white/30 px-4 py-1.5 rounded-full text-white text-xs md:text-sm font-medium mb-4">
                  ✨ Premium Healthcare Products
                </span>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-3 md:mb-4 drop-shadow-2xl leading-tight">
                  Your Health,<br className="hidden md:block" /> Our Priority
                </h1>
                <p className="text-sm md:text-lg lg:text-xl text-gray-200 mb-6 md:mb-8 max-w-lg">
                  Discover quality medicines and healthcare products at your fingertips
                </p>
                <div className="flex flex-wrap gap-3">
                  <button 
                    onClick={() => navigate('/products')}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold px-6 md:px-8 py-3 md:py-4 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center gap-2 group/btn transform hover:scale-105"
                  >
                    Shop Now 
                    <FaArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform" />
                  </button>
                  <button 
                    onClick={() => navigate('/categories')}
                    className="bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 text-white font-semibold px-6 md:px-8 py-3 md:py-4 rounded-xl transition-all duration-300 transform hover:scale-105"
                  >
                    View Categories
                  </button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prevBanner}
            className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/40 rounded-full p-3 md:p-4 transition-all duration-300 opacity-0 group-hover:opacity-100 hidden md:block shadow-lg"
            aria-label="Previous banner"
          >
            <FaChevronLeft className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={nextBanner}
            className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/40 rounded-full p-3 md:p-4 transition-all duration-300 opacity-0 group-hover:opacity-100 hidden md:block shadow-lg"
            aria-label="Next banner"
          >
            <FaChevronRight className="w-5 h-5 text-white" />
          </button>

          {/* Progress dots */}
          <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {banners.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentBanner(i)}
                className={`h-2 md:h-2.5 rounded-full transition-all duration-500 ${
                  currentBanner === i
                    ? "w-8 md:w-12 bg-gradient-to-r from-purple-500 to-pink-500"
                    : "w-2 md:w-2.5 bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Go to banner ${i + 1}`}
              ></button>
            ))}
          </div>
        </motion.div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 md:p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              <div className={`w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                <feature.icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
              </div>
              <h3 className="text-white font-semibold text-base md:text-lg mb-1">{feature.title}</h3>
              <p className="text-gray-300 text-sm md:text-base">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🛍️ Premium Category Section */}
      <div className="container mx-auto px-4 mt-16 md:mt-20 relative z-10 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between mb-8 md:mb-12"
        >
          <div>
            <h2 className="text-white text-2xl md:text-4xl lg:text-5xl font-bold relative inline-block">
              Shop by Category
              <span className="absolute left-0 -bottom-2 w-full h-1 md:h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"></span>
            </h2>
            <p className="text-gray-300 mt-3 md:mt-4 text-sm md:text-base">Explore our wide range of healthcare products</p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/categories')}
            className="hidden md:flex items-center gap-2 text-white/80 hover:text-white bg-white/5 border border-white/20 px-5 py-2.5 rounded-xl transition-all duration-300 hover:bg-white/10"
          >
            View All <FaArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>

        <motion.div
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 md:gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
        >
          {loadingCategory
            ? new Array(8).fill(null).map((_, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 md:p-5 h-32 md:h-40 flex flex-col justify-center items-center gap-3 border border-white/10 animate-pulse"
                >
                  <div className="bg-white/10 w-14 h-14 md:w-16 md:h-16 rounded-full"></div>
                  <div className="bg-white/10 w-16 md:w-20 h-3 md:h-4 rounded"></div>
                </motion.div>
              ))
            : categoryData.map((cat, index) => (
                <motion.div
                  key={cat._id}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -8,
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleRedirectProductListpage(cat._id, cat.name)}
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-3 md:p-5 cursor-pointer hover:bg-white/15 hover:border-purple-500/40 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 flex flex-col items-center gap-2 md:gap-3 group"
                >
                  <div className="w-14 h-14 md:w-20 md:h-20 flex items-center justify-center bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full p-2 md:p-3 group-hover:from-purple-500/30 group-hover:to-blue-500/30 transition-all duration-300">
                    <img
                      src={cat.image || "/placeholder.png"}
                      alt={cat.name}
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                      loading="lazy"
                    />
                  </div>
                  <p className="text-center text-xs md:text-sm font-semibold text-white leading-tight group-hover:text-purple-300 transition-colors line-clamp-2">
                    {cat.name}
                  </p>
                  <div className="h-[3px] w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-8 md:group-hover:w-12 transition-all duration-300 rounded-full"></div>
                </motion.div>
              ))}
        </motion.div>
      </div>

      {/* 🧾 Premium Category Wise Product Display */}
      <div className="container mx-auto px-4 mt-16 md:mt-24 space-y-16 md:space-y-20 relative z-10 max-w-7xl">
        {categoryData?.map((c, i) => (
          <motion.div
            key={c?._id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: i * 0.05 }}
          >
            <CategoryWiseProductDisplay id={c?._id} name={c?.name} />
          </motion.div>
        ))}
      </div>

      {/* Testimonials Section */}
      <div className="container mx-auto px-4 mt-20 md:mt-28 relative z-10 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-14"
        >
          <h2 className="text-white text-2xl md:text-4xl font-bold inline-block relative">
            What Our Customers Say
            <span className="absolute left-0 -bottom-2 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"></span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 transition-all duration-300 relative"
            >
              <FaQuoteLeft className="w-8 h-8 text-purple-500/50 absolute top-4 right-4" />
              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="w-4 h-4 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-200 mb-4 text-sm md:text-base">{testimonial.text}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">{testimonial.name[0]}</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-gray-400 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 mt-20 md:mt-28 relative z-10 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-purple-600/30 via-blue-600/20 to-indigo-600/30 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 md:p-12 lg:p-16 text-center relative overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl"></div>
          
          <FaShoppingBag className="w-12 h-12 md:w-16 md:h-16 text-white mx-auto mb-4 md:mb-6 animate-float" />
          <h2 className="text-white text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
            Ready to Start Shopping?
          </h2>
          <p className="text-gray-200 text-sm md:text-lg mb-6 md:mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers and experience the best in pharmaceutical care
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <button
              onClick={() => navigate('/products')}
              className="bg-white text-purple-600 font-semibold px-8 py-3 md:px-10 md:py-4 rounded-xl hover:bg-purple-100 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Browse Products
            </button>
            <button
              onClick={() => navigate('/register')}
              className="bg-transparent border-2 border-white text-white font-semibold px-8 py-3 md:px-10 md:py-4 rounded-xl hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
            >
              Create Account
            </button>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Home;