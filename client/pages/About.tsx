import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Shield, Users, Award, Globe, CheckCircle, Star, 
  TrendingUp, Clock, MapPin, AlertTriangle, Heart,
  Phone, Mail, Building, Flag, Target, Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function About() {
  const [activeTab, setActiveTab] = useState("mission");

  const governmentStats = [
    { number: "15,000+", label: "Issues Resolved", description: "Across Major Indian Cities" },
    { number: "50+", label: "Government Partners", description: "Municipal Corporations" },
    { number: "2.3M+", label: "Active Citizens", description: "Registered Users" },
    { number: "96%", label: "Success Rate", description: "Issue Resolution" }
  ];

  const features = [
    {
      icon: Shield,
      title: "Government Verified",
      description: "Official Government of India platform with verified municipal partnerships",
      color: "text-blue-600 bg-blue-100"
    },
    {
      icon: Clock,
      title: "24/7 Monitoring",
      description: "Round-the-clock government monitoring of all reported civic issues",
      color: "text-green-600 bg-green-100"
    },
    {
      icon: Globe,
      title: "Pan-India Coverage",
      description: "Covering all major Indian cities with local government integration",
      color: "text-orange-600 bg-orange-100"
    },
    {
      icon: Award,
      title: "Digital India Initiative",
      description: "Part of Government's Digital India vision for transparent governance",
      color: "text-purple-600 bg-purple-100"
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai, Maharashtra",
      role: "Software Engineer",
      rating: 5,
      text: "CivicTrack helped me report a dangerous pothole near my office. The Mumbai Municipal Corporation fixed it within 3 days! Amazing government response.",
      avatar: "PS"
    },
    {
      name: "Rajesh Kumar",
      location: "Delhi, NCR",
      role: "Business Owner",
      rating: 5,
      text: "Reported a broken streetlight through this platform. Delhi Municipal Corporation responded immediately and fixed it the same week. Excellent government service!",
      avatar: "RK"
    },
    {
      name: "Dr. Sneha Reddy",
      location: "Bangalore, Karnataka",
      role: "Medical Professional",
      rating: 5,
      text: "This government platform is revolutionary! Reported waste management issues in our hospital area, and the Bangalore Municipal Corporation took immediate action.",
      avatar: "SR"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-civic-grey-50 via-white to-civic-blue-50">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-civic-blue-500/10 to-green-500/10"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="bg-gradient-to-r from-orange-100 to-green-100 text-civic-grey-800 border-2 border-civic-blue-200 mb-8 px-8 py-4 text-lg font-bold">
            <Flag className="w-6 h-6 mr-3 text-orange-500" />
            GOVERNMENT OF INDIA • OFFICIAL PLATFORM
            <Shield className="w-6 h-6 ml-3 text-green-500" />
          </Badge>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-8">
            <span className="font-display bg-gradient-to-r from-orange-600 via-civic-blue-600 to-green-600 bg-clip-text text-transparent block mb-4">
              CivicTrack
            </span>
            <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold text-civic-grey-700 mt-6">
              Empowering Every Indian Citizen
            </span>
          </h1>
          
          <p className="text-2xl lg:text-3xl text-civic-grey-600 leading-relaxed mb-12 max-w-5xl mx-auto font-medium">
            The official Government of India civic engagement platform connecting citizens directly 
            with local authorities for transparent, efficient, and accountable governance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link to="/report">
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-gradient-to-r from-orange-500 via-civic-blue-600 to-green-500 hover:from-orange-600 hover:via-civic-blue-700 hover:to-green-600 text-white px-12 py-6 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 group text-xl font-black"
              >
                <AlertTriangle className="w-6 h-6 mr-3" />
                Report to Government
                <Zap className="w-6 h-6 ml-3 group-hover:animate-pulse" />
              </Button>
            </Link>
            
            <Link to="/issues">
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full sm:w-auto border-2 border-civic-blue-500 text-civic-blue-600 hover:bg-civic-blue-50 px-12 py-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 text-xl font-bold"
              >
                <MapPin className="w-6 h-6 mr-3" />
                Track Government Action
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Government Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-civic-grey-900 mb-6">
              Government Impact Statistics
            </h2>
            <p className="text-xl text-civic-grey-600 max-w-3xl mx-auto font-medium">
              Real numbers from our partnership with Government of India and Municipal Corporations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {governmentStats.map((stat, index) => (
              <Card key={index} className="card-professional p-8 text-center border-l-4 border-l-civic-blue-500 hover:scale-105 transition-all duration-300">
                <div className="text-5xl font-black text-civic-blue-600 mb-3">
                  {stat.number}
                </div>
                <div className="text-lg font-bold text-civic-grey-900 mb-2">{stat.label}</div>
                <div className="text-sm text-civic-grey-600 font-medium">{stat.description}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Tabs */}
      <section className="py-20 bg-gradient-to-r from-civic-blue-50 to-civic-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-black text-civic-grey-900 mb-6">
              Our Government Mission
            </h2>
          </div>
          
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-2xl p-2 shadow-xl border-2 border-civic-blue-200">
              <div className="flex space-x-2">
                {[
                  { id: "mission", label: "Mission" },
                  { id: "vision", label: "Vision" },
                  { id: "values", label: "Values" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-8 py-4 rounded-xl font-bold transition-all duration-300 ${
                      activeTab === tab.id
                        ? "bg-civic-blue-500 text-white shadow-lg"
                        : "text-civic-grey-600 hover:text-civic-blue-600 hover:bg-civic-blue-50"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Card className="card-professional p-12 max-w-4xl mx-auto border-2 border-civic-blue-200">
            {activeTab === "mission" && (
              <div className="text-center">
                <Target className="w-16 h-16 text-civic-blue-600 mx-auto mb-6" />
                <h3 className="text-3xl font-black text-civic-grey-900 mb-6">Our Mission</h3>
                <p className="text-xl text-civic-grey-700 leading-relaxed font-medium">
                  To bridge the gap between Indian citizens and government authorities through technology, 
                  ensuring every civic issue is heard, tracked, and resolved with complete transparency. 
                  We are committed to building a responsive governance system that serves every Indian citizen effectively.
                </p>
              </div>
            )}
            
            {activeTab === "vision" && (
              <div className="text-center">
                <Globe className="w-16 h-16 text-civic-green-600 mx-auto mb-6" />
                <h3 className="text-3xl font-black text-civic-grey-900 mb-6">Our Vision</h3>
                <p className="text-xl text-civic-grey-700 leading-relaxed font-medium">
                  To create a digitally empowered India where every citizen has direct access to government services, 
                  where civic issues are resolved efficiently, and where transparency and accountability are the 
                  foundations of governance. Building the world's largest democracy through technology.
                </p>
              </div>
            )}
            
            {activeTab === "values" && (
              <div className="text-center">
                <Heart className="w-16 h-16 text-civic-orange-600 mx-auto mb-6" />
                <h3 className="text-3xl font-black text-civic-grey-900 mb-6">Our Values</h3>
                <div className="grid md:grid-cols-2 gap-6 text-left">
                  <div>
                    <h4 className="font-bold text-civic-grey-900 mb-2">🇮🇳 Transparency</h4>
                    <p className="text-civic-grey-700 font-medium">Complete openness in government processes and citizen communications.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-civic-grey-900 mb-2">⚡ Efficiency</h4>
                    <p className="text-civic-grey-700 font-medium">Quick response times and streamlined government procedures.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-civic-grey-900 mb-2">🤝 Accountability</h4>
                    <p className="text-civic-grey-700 font-medium">Every government action is tracked and publicly accessible.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-civic-grey-900 mb-2">🏛️ Service</h4>
                    <p className="text-civic-grey-700 font-medium">Dedicated to serving every Indian citizen with respect and care.</p>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-civic-grey-900 mb-6">
              Government Platform Features
            </h2>
            <p className="text-xl text-civic-grey-600 max-w-3xl mx-auto font-medium">
              Built with cutting-edge technology to serve Indian citizens effectively
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="card-professional p-8 text-center hover:scale-105 transition-all duration-300 border-2 border-civic-grey-200">
                <div className={`w-16 h-16 mx-auto ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-civic-grey-900 mb-4">{feature.title}</h3>
                <p className="text-civic-grey-600 leading-relaxed font-medium">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Citizen Testimonials */}
      <section className="py-20 bg-gradient-to-r from-civic-blue-50 to-civic-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-civic-grey-900 mb-6">
              What Indian Citizens Say
            </h2>
            <p className="text-xl text-civic-grey-600 max-w-3xl mx-auto font-medium">
              Real reviews from citizens who experienced government responsiveness through CivicTrack
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-professional p-8 border-2 border-civic-blue-200">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-civic-blue-500 text-white rounded-full flex items-center justify-center font-bold text-lg mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-civic-grey-900">{testimonial.name}</h4>
                    <p className="text-sm text-civic-grey-600 font-medium">{testimonial.role}</p>
                    <p className="text-xs text-civic-grey-500">{testimonial.location}</p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                
                <blockquote className="text-civic-grey-700 leading-relaxed font-medium italic">
                  "{testimonial.text}"
                </blockquote>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Government Contact */}
      <section className="py-20 bg-civic-grey-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black mb-6">
              Official Government Contact
            </h2>
            <p className="text-xl text-civic-grey-300 max-w-3xl mx-auto font-medium">
              Get in touch with our government support team for any assistance
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="p-8 bg-civic-grey-800 border-2 border-civic-blue-500 text-center">
              <Phone className="w-12 h-12 text-civic-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-4">Official Helpline</h3>
              <p className="text-civic-blue-400 text-2xl font-black">+917082560578</p>
              <p className="text-civic-grey-300 mt-2 font-medium">24/7 Government Support</p>
            </Card>
            
            <Card className="p-8 bg-civic-grey-800 border-2 border-civic-green-500 text-center">
              <Mail className="w-12 h-12 text-civic-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-4">Official Email</h3>
              <p className="text-civic-green-400 text-xl font-black">civictrack001@gmail.com</p>
              <p className="text-civic-grey-300 mt-2 font-medium">Government Communications</p>
            </Card>
            
            <Card className="p-8 bg-civic-grey-800 border-2 border-civic-orange-500 text-center">
              <Building className="w-12 h-12 text-civic-orange-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-4">Official Portal</h3>
              <p className="text-civic-orange-400 text-xl font-black">civictrack.gov.in</p>
              <p className="text-civic-grey-300 mt-2 font-medium">Government of India</p>
            </Card>
          </div>
          
          <div className="text-center mt-16">
            <Badge className="bg-gradient-to-r from-orange-500 to-green-500 text-white px-8 py-4 text-lg font-bold">
              <Shield className="w-6 h-6 mr-3" />
              VERIFIED GOVERNMENT PLATFORM
              <CheckCircle className="w-6 h-6 ml-3" />
            </Badge>
          </div>
        </div>
      </section>
    </div>
  );
}
