import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Menu, X, MapPin, AlertTriangle, User, Settings, Activity, Home, Grid3X3, Bell, Search, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: "info" | "success" | "warning";
  read: boolean;
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  
  const isActive = (path: string) => location.pathname === path;
  
  const navigation = [
    { name: "Home", href: "/", icon: Home },
    { name: "About", href: "/about", icon: Info },
    { name: "Categories", href: "/categories", icon: Grid3X3 },
    { name: "Browse Issues", href: "/issues", icon: Activity },
    { name: "Report Issue", href: "/report", icon: AlertTriangle },
  ];

  // Enhanced notifications with government context
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "Government Update",
      message: "Your pothole report (#CIV2024-001) in Andheri has been assigned to Mumbai Municipal Corporation for immediate action",
      time: "2 hours ago",
      type: "info",
      read: false
    },
    {
      id: "2", 
      title: "Issue Resolved - Government Action",
      message: "Street light repair completed at Connaught Place by Delhi Municipal Corporation. Issue status: RESOLVED",
      time: "1 day ago",
      type: "success",
      read: false
    },
    {
      id: "3",
      title: "Nearby Government Alert",
      message: "A high-priority waste management issue was reported 0.5km from your location in Bandra West - Government response initiated",
      time: "2 days ago",
      type: "warning",
      read: true
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/issues?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "success": return "border-l-green-500 bg-green-50";
      case "warning": return "border-l-orange-500 bg-orange-50";
      default: return "border-l-blue-500 bg-blue-50";
    }
  };
  
  return (
    <header className="bg-white/95 backdrop-blur-xl border-b-2 border-civic-blue-200 sticky top-0 z-50 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Enhanced Government Logo */}
          <Link to="/" className="flex items-center space-x-4 group">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-500 via-civic-blue-600 to-green-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-xl border-2 border-white">
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-orange-400 to-green-400 rounded-full animate-pulse border border-white"></div>
            </div>
            <div>
              <div className="text-2xl font-black font-display bg-gradient-to-r from-orange-600 via-civic-blue-600 to-green-600 bg-clip-text text-transparent">
                CivicTrack
              </div>
              <div className="text-xs text-civic-grey-600 font-bold">GOVERNMENT OF INDIA</div>
            </div>
          </Link>
          
          {/* Enhanced Desktop Navigation - BOLD */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "relative px-6 py-4 rounded-xl font-bold text-sm transition-all duration-300 flex flex-col items-center space-y-1 group min-w-[110px] border-2",
                    isActive(item.href)
                      ? "bg-gradient-to-br from-civic-blue-500 to-civic-blue-600 text-white shadow-xl scale-110 border-civic-blue-700"
                      : "text-civic-grey-700 hover:text-civic-blue-600 hover:bg-gradient-to-br hover:from-civic-blue-50 hover:to-civic-blue-100 hover:scale-105 border-transparent hover:border-civic-blue-300"
                  )}
                >
                  <Icon className={cn("w-5 h-5", isActive(item.href) ? "text-white" : "text-civic-grey-600 group-hover:text-civic-blue-600")} />
                  <span className="text-xs font-black tracking-wide">{item.name}</span>
                  
                  {/* Active indicator */}
                  {isActive(item.href) && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow-lg"></div>
                  )}
                  
                  {/* Enhanced hover effect */}
                  <div className={cn(
                    "absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                    !isActive(item.href) && "bg-gradient-to-br from-civic-blue-100/60 to-civic-blue-200/60"
                  )}></div>
                </Link>
              );
            })}
          </nav>
          
          {/* Enhanced Desktop Auth & Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Functional Search Button */}
            <div className="relative">
              <Button 
                variant="ghost" 
                size="sm" 
                className="p-3 rounded-xl hover:bg-civic-blue-50 border-2 border-transparent hover:border-civic-blue-300 font-bold"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
              >
                <Search className="w-5 h-5 text-civic-grey-600" />
              </Button>
              
              {/* Search Dropdown */}
              {isSearchOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-2xl border-2 border-civic-blue-200 p-4 z-50">
                  <form onSubmit={handleSearch}>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-civic-grey-400" />
                      <Input
                        placeholder="Search government tracked issues..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4 py-3 border-civic-grey-200 focus:border-civic-blue-500 rounded-lg font-medium"
                        autoFocus
                      />
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="text-sm text-civic-grey-500 font-medium">
                        Press Enter to search
                      </div>
                      <Button type="submit" size="sm" className="bg-civic-blue-500 hover:bg-civic-blue-600 font-bold">
                        Search
                      </Button>
                    </div>
                  </form>
                  
                  {/* Quick Search Suggestions */}
                  <div className="mt-4 border-t border-civic-grey-200 pt-4">
                    <p className="text-xs font-bold text-civic-grey-700 mb-2">Popular Government Searches:</p>
                    <div className="flex flex-wrap gap-2">
                      {["Mumbai Potholes", "Delhi Traffic", "Bangalore Waste", "Chennai Flooding"].map((suggestion) => (
                        <button
                          key={suggestion}
                          onClick={() => {
                            setSearchQuery(suggestion);
                            navigate(`/issues?search=${encodeURIComponent(suggestion)}`);
                            setIsSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="text-xs bg-civic-grey-100 hover:bg-civic-blue-100 text-civic-grey-700 hover:text-civic-blue-700 px-3 py-2 rounded-lg transition-colors font-semibold"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Enhanced Notification Bell */}
            <div className="relative">
              <Button 
                variant="ghost" 
                size="sm" 
                className="relative p-3 rounded-xl hover:bg-civic-blue-50 border-2 border-transparent hover:border-civic-blue-300 font-bold"
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              >
                <Bell className="w-5 h-5 text-civic-grey-600" />
                {unreadCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 bg-civic-red-500 text-white text-xs px-2 py-1 rounded-full min-w-[20px] h-[20px] flex items-center justify-center font-bold border-2 border-white">
                    {unreadCount}
                  </Badge>
                )}
              </Button>
              
              {/* Enhanced Notifications Dropdown */}
              {isNotificationOpen && (
                <div className="absolute right-0 top-full mt-2 w-96 bg-white rounded-xl shadow-2xl border-2 border-civic-blue-200 z-50 max-h-96 overflow-y-auto">
                  <div className="p-4 border-b-2 border-civic-grey-200 bg-gradient-to-r from-civic-blue-50 to-civic-blue-100">
                    <div className="flex items-center justify-between">
                      <h3 className="font-black text-civic-grey-900">Government Notifications</h3>
                      <Badge variant="secondary" className="bg-civic-blue-500 text-white font-bold">
                        {unreadCount} new
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 border-l-4 cursor-pointer hover:bg-civic-grey-50 transition-colors ${getNotificationColor(notification.type)} ${
                            !notification.read ? 'bg-opacity-100' : 'bg-opacity-50'
                          }`}
                          onClick={() => markAsRead(notification.id)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-bold text-civic-grey-900 text-sm">
                                  {notification.title}
                                </h4>
                                {!notification.read && (
                                  <div className="w-3 h-3 bg-civic-blue-500 rounded-full border border-white"></div>
                                )}
                              </div>
                              <p className="text-sm text-civic-grey-600 leading-relaxed font-medium">
                                {notification.message}
                              </p>
                              <p className="text-xs text-civic-grey-500 mt-2 font-semibold">
                                {notification.time}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-8 text-center">
                        <Bell className="w-12 h-12 text-civic-grey-300 mx-auto mb-3" />
                        <p className="text-civic-grey-500 font-medium">No government notifications yet</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4 border-t-2 border-civic-grey-200">
                    <Button variant="outline" className="w-full text-sm font-bold" onClick={() => setIsNotificationOpen(false)}>
                      View All Government Notifications
                    </Button>
                  </div>
                </div>
              )}
            </div>
            
            {/* Enhanced Login Button */}
            <Link to="/login">
              <Button variant="outline" size="sm" className="border-2 border-civic-grey-400 hover:border-civic-blue-400 hover:text-civic-blue-600 rounded-xl px-6 py-3 font-bold text-civic-grey-700">
                <User className="w-4 h-4 mr-2" />
                Citizen Login
              </Button>
            </Link>
            
            {/* Enhanced Admin Button */}
            <Link to="/admin">
              <Button size="sm" className="bg-gradient-to-r from-civic-blue-500 to-civic-blue-600 hover:from-civic-blue-600 hover:to-civic-blue-700 text-white rounded-xl px-6 py-3 shadow-xl hover:shadow-2xl transition-all duration-300 font-black border-2 border-civic-blue-700">
                <Settings className="w-4 h-4 mr-2" />
                Government Admin
              </Button>
            </Link>
          </div>
          
          {/* Enhanced Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-3 rounded-xl hover:bg-civic-blue-50 border-2 border-transparent hover:border-civic-blue-300"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-civic-grey-600" />
              ) : (
                <Menu className="w-6 h-6 text-civic-grey-600" />
              )}
            </Button>
          </div>
        </div>
        
        {/* Enhanced Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t-2 border-civic-grey-200 fade-in bg-white/95 backdrop-blur-xl">
            {/* Mobile Search */}
            <div className="px-4 mb-4">
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-civic-grey-400" />
                  <Input
                    placeholder="Search government issues..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-civic-grey-200 focus:border-civic-blue-500 rounded-lg font-medium"
                  />
                </div>
              </form>
            </div>
            
            <nav className="space-y-3 px-4">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={cn(
                      "flex items-center space-x-4 px-6 py-4 rounded-xl transition-all duration-300 group font-bold border-2",
                      isActive(item.href)
                        ? "bg-gradient-to-r from-civic-blue-500 to-civic-blue-600 text-white shadow-lg border-civic-blue-700"
                        : "text-civic-grey-700 hover:text-civic-blue-600 hover:bg-gradient-to-r hover:from-civic-blue-50 hover:to-civic-blue-100 border-transparent hover:border-civic-blue-300"
                    )}
                  >
                    <Icon className={cn("w-5 h-5", isActive(item.href) ? "text-white" : "text-civic-grey-600 group-hover:text-civic-blue-600")} />
                    <span className="font-black">{item.name}</span>
                  </Link>
                );
              })}
              
              {/* Mobile Auth Links */}
              <div className="pt-6 mt-6 border-t-2 border-civic-grey-200 space-y-3">
                {/* Mobile Notifications */}
                <div className="flex items-center justify-between px-6 py-3 rounded-xl bg-civic-grey-50 border-2 border-civic-grey-200">
                  <div className="flex items-center space-x-3">
                    <Bell className="w-5 h-5 text-civic-grey-600" />
                    <span className="font-bold text-civic-grey-700">Government Notifications</span>
                  </div>
                  {unreadCount > 0 && (
                    <Badge className="bg-civic-red-500 text-white font-bold">{unreadCount}</Badge>
                  )}
                </div>
                
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center space-x-4 px-6 py-4 rounded-xl text-civic-grey-700 hover:text-civic-blue-600 hover:bg-civic-blue-50 transition-all duration-300 font-bold border-2 border-transparent hover:border-civic-blue-300"
                >
                  <User className="w-5 h-5" />
                  <span className="font-black">Citizen Login</span>
                </Link>
                
                <Link
                  to="/admin"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center space-x-4 px-6 py-4 rounded-xl bg-gradient-to-r from-civic-blue-500 to-civic-blue-600 text-white shadow-lg border-2 border-civic-blue-700"
                >
                  <Settings className="w-5 h-5" />
                  <span className="font-black">Government Admin</span>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
      
      {/* Click outside to close dropdowns */}
      {(isNotificationOpen || isSearchOpen) && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
            setIsNotificationOpen(false);
            setIsSearchOpen(false);
          }}
        />
      )}
    </header>
  );
}
