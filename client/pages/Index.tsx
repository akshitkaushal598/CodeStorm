import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  ChevronRight, MapPin, Users, CheckCircle, AlertTriangle, Clock, 
  MessageSquare, Shield, Activity, TrendingUp, Star, Award,
  ArrowRight, Play, Globe, BarChart3, Zap, Target, Heart,
  Phone, Mail, Instagram, Twitter, Facebook, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Index() {
  const [isLoaded, setIsLoaded] = useState(false);

  // Indian civic problems with real context
  const indianProblems = [
    {
      id: 1,
      title: "Mumbai Roads During Monsoon",
      description: "Major pothole issues in Andheri-Kurla Road affecting thousands of daily commuters. Water logging makes these dangerous craters invisible during heavy rains, causing vehicle damage and traffic delays.",
      image: "https://images.pexels.com/photos/29057959/pexels-photo-29057959.jpeg",
      location: "Andheri-Kurla Road, Mumbai",
      urgency: "High",
      reports: 342
    },
    {
      id: 2,
      title: "Waste Management Crisis in Delhi",
      description: "Overflowing garbage bins in Connaught Place area creating hygiene issues. Street vendors and tourists affected by poor waste collection system, leading to health concerns and environmental degradation.",
      image: "https://images.pexels.com/photos/12530983/pexels-photo-12530983.jpeg",
      location: "Connaught Place, Delhi",
      urgency: "Medium",
      reports: 156
    },
    {
      id: 3,
      title: "Monsoon Flooding in Kolkata",
      description: "Annual waterlogging in Salt Lake area during monsoon season. Poor drainage system affects thousands of residents and local businesses, causing property damage and transportation disruptions.",
      image: "https://images.pexels.com/photos/26202074/pexels-photo-26202074.jpeg",
      location: "Salt Lake City, Kolkata",
      urgency: "Critical",
      reports: 428
    },
    {
      id: 4,
      title: "Drainage Emergency in Chennai",
      description: "Blocked storm drains in T. Nagar causing severe waterlogging during monsoon. Emergency responders working around the clock to address flooding issues affecting residential and commercial areas.",
      image: "https://images.pexels.com/photos/28447789/pexels-photo-28447789.jpeg",
      location: "T. Nagar, Chennai",
      urgency: "Critical", 
      reports: 267
    }
  ];

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "Critical": return "bg-civic-red-500 text-white";
      case "High": return "bg-civic-orange-500 text-white";
      case "Medium": return "bg-civic-blue-500 text-white";
      default: return "bg-civic-green-500 text-white";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-civic-grey-50 via-white to-civic-blue-50">
      
      {/* Enhanced Hero Section - Much Larger */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Beautiful Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-civic-blue-200/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-80 h-80 bg-civic-green-200/15 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-civic-orange-200/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            
            {/* Enhanced Header */}
            <div className="mb-12">
              <Badge className="bg-gradient-to-r from-orange-100 to-green-100 text-civic-grey-800 border-none mb-8 px-8 py-4 text-lg font-medium shadow-large">
                <Heart className="w-5 h-5 mr-3 text-red-500" />
                BUILT FOR INDIAN COMMUNITIES
                <Sparkles className="w-5 h-5 ml-3 text-yellow-500" />
              </Badge>
            </div>
            
            {/* Massive, Beautiful Title */}
            <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold leading-tight mb-12">
              <span className="font-display bg-gradient-to-r from-orange-500 via-civic-blue-600 to-green-600 bg-clip-text text-transparent block mb-4">
                CivicTrack
              </span>
              <span className="block text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-normal text-civic-grey-700 mt-8">
                Your City, Your Voice
              </span>
              <span className="block text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-light text-civic-grey-600 mt-4">
                Empowering Indian Communities
              </span>
            </h1>
            
            {/* Enhanced Description */}
            <p className="text-2xl lg:text-3xl text-civic-grey-600 leading-relaxed mb-16 max-w-5xl mx-auto">
              Report civic issues across India, track their progress, and build stronger communities. 
              From Mumbai's potholes to Delhi's traffic - make your voice heard and see real change happen.
            </p>
            
            {/* Large CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-8 justify-center mb-20">
              <Link to="/report">
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto gradient-primary text-white px-16 py-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 group text-2xl font-semibold"
                >
                  <AlertTriangle className="w-8 h-8 mr-4" />
                  Report an Issue
                  <ChevronRight className="w-8 h-8 ml-4 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
              
              <Link to="/issues">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full sm:w-auto border-2 border-civic-blue-500 text-civic-blue-600 hover:bg-civic-blue-50 px-16 py-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 text-2xl font-semibold"
                >
                  <MapPin className="w-8 h-8 mr-4" />
                  Browse Issues
                </Button>
              </Link>
            </div>
            
            {/* Indian City Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="card-professional p-8 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
                <div className="text-5xl font-bold font-display text-orange-600 mb-3">
                  Mumbai
                </div>
                <div className="text-lg text-civic-grey-600">1,247 Issues Resolved</div>
                <div className="text-sm text-green-600 flex items-center justify-center mt-2">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  85% Success Rate
                </div>
              </div>
              <div className="card-professional p-8 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <div className="text-5xl font-bold font-display text-blue-600 mb-3">
                  Delhi
                </div>
                <div className="text-lg text-civic-grey-600">2,156 Issues Resolved</div>
                <div className="text-sm text-green-600 flex items-center justify-center mt-2">
                  <Award className="w-4 h-4 mr-1" />
                  91% Success Rate
                </div>
              </div>
              <div className="card-professional p-8 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                <div className="text-5xl font-bold font-display text-green-600 mb-3">
                  Bangalore
                </div>
                <div className="text-lg text-civic-grey-600">1,842 Issues Resolved</div>
                <div className="text-sm text-green-600 flex items-center justify-center mt-2">
                  <Users className="w-4 h-4 mr-1" />
                  88% Success Rate
                </div>
              </div>
              <div className="card-professional p-8 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                <div className="text-5xl font-bold font-display text-purple-600 mb-3">
                  Chennai
                </div>
                <div className="text-lg text-civic-grey-600">967 Issues Resolved</div>
                <div className="text-sm text-green-600 flex items-center justify-center mt-2">
                  <Target className="w-4 h-4 mr-1" />
                  79% Success Rate
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Indian Civic Problems Section - Separate Cards */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-civic-red-100 text-civic-red-700 border-civic-red-200 mb-6 px-6 py-3 text-lg font-medium">
              <AlertTriangle className="w-5 h-5 mr-2" />
              MAJOR INDIAN CIVIC ISSUES
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold font-display text-civic-grey-900 mb-6">
              Issues Reported Across India
              <span className="block text-civic-blue-600 mt-2">
                Real Problems, Real Solutions
              </span>
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {indianProblems.map((problem, index) => (
              <Card 
                key={problem.id} 
                className={`card-professional overflow-hidden group hover:scale-[1.02] transition-all duration-500 ${isLoaded ? 'fade-in' : 'opacity-0'}`}
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <div className="relative">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={problem.image}
                      alt={problem.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  </div>
                  
                  {/* Problem Details Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={`${getUrgencyColor(problem.urgency)} px-3 py-1 text-sm font-semibold`}>
                        {problem.urgency} Priority
                      </Badge>
                      <div className="flex items-center text-sm">
                        <Users className="w-4 h-4 mr-1" />
                        {problem.reports} Reports
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-1">{problem.title}</h3>
                    <p className="text-sm opacity-90 flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {problem.location}
                    </p>
                  </div>
                </div>
                
                {/* Problem Description */}
                <div className="p-6">
                  <p className="text-civic-grey-700 leading-relaxed mb-4">
                    {problem.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-civic-grey-500">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>2 days ago</span>
                      </div>
                      <div className="flex items-center">
                        <MessageSquare className="w-4 h-4 mr-1" />
                        <span>{Math.floor(problem.reports / 10)} Comments</span>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="border-civic-blue-500 text-civic-blue-600 hover:bg-civic-blue-50">
                      View Details
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-24 bg-gradient-to-br from-civic-grey-50 to-civic-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <Badge className="bg-civic-green-100 text-civic-green-700 border-civic-green-200 mb-6 px-6 py-3 text-lg font-medium">
              <Target className="w-5 h-5 mr-2" />
              HOW IT WORKS
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold font-display text-civic-grey-900 mb-6">
              Simple, Effective Process
              <span className="block text-civic-blue-600 mt-2">
                Just Three Easy Steps
              </span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <Card className="card-professional p-8 text-center group hover:scale-105 transition-all duration-500 bg-gradient-to-br from-orange-50 to-orange-100">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center mb-6 shadow-xl group-hover:rotate-3 transition-transform duration-300">
                <AlertTriangle className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-semibold font-display text-civic-grey-900 mb-4">
                Report Issues
              </h3>
              <p className="text-civic-grey-600 leading-relaxed">
                Submit civic problems instantly with photos, location, and detailed descriptions. 
                Anonymous reporting available for sensitive issues affecting your community.
              </p>
            </Card>
            
            {/* Step 2 */}
            <Card className="card-professional p-8 text-center group hover:scale-105 transition-all duration-500 bg-gradient-to-br from-blue-50 to-blue-100">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-civic-blue-500 to-civic-blue-600 rounded-3xl flex items-center justify-center mb-6 shadow-xl group-hover:rotate-3 transition-transform duration-300">
                <Clock className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-semibold font-display text-civic-grey-900 mb-4">
                Track Progress
              </h3>
              <p className="text-civic-grey-600 leading-relaxed">
                Follow your issue from report to resolution with real-time updates. 
                Monitor how local authorities respond and see your community improve daily.
              </p>
            </Card>
            
            {/* Step 3 */}
            <Card className="card-professional p-8 text-center group hover:scale-105 transition-all duration-500 bg-gradient-to-br from-green-50 to-green-100">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-3xl flex items-center justify-center mb-6 shadow-xl group-hover:rotate-3 transition-transform duration-300">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-semibold font-display text-civic-grey-900 mb-4">
                See Results
              </h3>
              <p className="text-civic-grey-600 leading-relaxed">
                Celebrate resolved issues and witness community transformation. 
                Build trust through complete transparency and collaborative problem-solving.
              </p>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Call to Action Section */}
      <section className="py-32 bg-gradient-to-r from-orange-500 via-civic-blue-600 to-green-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/90 via-civic-blue-600/90 to-green-600/90"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="bg-white/20 text-white border-white/30 mb-8 px-8 py-4 text-xl font-medium">
            <Globe className="w-6 h-6 mr-3" />
            BUILDING BETTER INDIA
          </Badge>
          
          <h2 className="text-5xl lg:text-7xl font-bold font-display text-white mb-8">
            Start Making a Difference
            <span className="block text-3xl lg:text-4xl font-normal text-white/90 mt-6">
              Join Thousands of Active Citizens
            </span>
          </h2>
          
          <p className="text-2xl text-white/90 mb-16 max-w-4xl mx-auto leading-relaxed">
            Every report matters. Every resolution builds trust. 
            Connect with thousands of citizens who are making their communities better, one issue at a time.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <Link to="/report">
              <Button 
                size="lg"
                className="w-full sm:w-auto bg-white text-civic-blue-700 hover:bg-civic-grey-100 px-16 py-8 rounded-2xl text-2xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 group"
              >
                <AlertTriangle className="w-8 h-8 mr-4" />
                Report Issue Now
                <ArrowRight className="w-8 h-8 ml-4 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
            
            <Link to="/admin">
              <Button 
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10 px-16 py-8 rounded-2xl text-2xl font-bold backdrop-blur-sm transition-all duration-300"
              >
                <Shield className="w-8 h-8 mr-4" />
                Admin Access
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-civic-grey-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-green-500 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-3xl font-bold font-display text-white">CivicTrack</span>
                  <p className="text-civic-grey-300 text-sm">Building Better Communities</p>
                </div>
              </div>
              <p className="text-civic-grey-300 mb-8 text-lg leading-relaxed">
                Empowering Indian communities through transparent issue reporting and resolution tracking.
                Making civic engagement accessible, effective, and impactful for everyone.
              </p>
              <div className="flex space-x-4">
                <div className="w-12 h-12 bg-civic-blue-600 rounded-lg flex items-center justify-center hover-lift cursor-pointer">
                  <Facebook className="w-6 h-6" />
                </div>
                <div className="w-12 h-12 bg-civic-blue-600 rounded-lg flex items-center justify-center hover-lift cursor-pointer">
                  <Twitter className="w-6 h-6" />
                </div>
                <div className="w-12 h-12 bg-civic-blue-600 rounded-lg flex items-center justify-center hover-lift cursor-pointer">
                  <Instagram className="w-6 h-6" />
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
              <div className="space-y-3">
                <Link to="/issues" className="block text-civic-grey-300 hover:text-civic-blue-400 transition-colors text-lg">
                  Browse Issues
                </Link>
                <Link to="/report" className="block text-civic-grey-300 hover:text-civic-blue-400 transition-colors text-lg">
                  Report Issue
                </Link>
                <Link to="/login" className="block text-civic-grey-300 hover:text-civic-blue-400 transition-colors text-lg">
                  Login
                </Link>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-6">Contact Us</h4>
              <div className="space-y-3">
                <div className="flex items-center text-civic-grey-300">
                  <Phone className="w-5 h-5 mr-3" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center text-civic-grey-300">
                  <Mail className="w-5 h-5 mr-3" />
                  <span>support@civictrack.in</span>
                </div>
                <div className="text-civic-grey-300">
                  <p>Mumbai • Delhi • Bangalore</p>
                  <p>Chennai • Kolkata • Hyderabad</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-civic-grey-700 mt-16 pt-8 text-center text-civic-grey-400">
            <p className="text-lg">
              &copy; 2024 CivicTrack India. All rights reserved.
              <br/>
              <span className="text-sm">Built for communities, by communities.</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
