import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  Wrench, Lightbulb, Trash2, Droplets, TreePine, Navigation,
  Building2, Car, Wifi, Phone, AlertTriangle, Search,
  ArrowRight, TrendingUp, Clock, CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Category {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
  issueCount: number;
  trend: "up" | "down" | "stable";
  trendPercentage: number;
  avgResolutionTime: string;
}

const categories: Category[] = [
  {
    id: "roads",
    name: "Roads & Infrastructure",
    description: "Potholes, cracks, damaged sidewalks, traffic signals",
    icon: Wrench,
    color: "text-civic-blue-600",
    bgColor: "bg-civic-blue-100",
    issueCount: 247,
    trend: "up",
    trendPercentage: 12,
    avgResolutionTime: "5.2 days"
  },
  {
    id: "lighting",
    name: "Street Lighting",
    description: "Broken streetlights, dark areas, faulty illumination",
    icon: Lightbulb,
    color: "text-civic-orange-600",
    bgColor: "bg-civic-orange-100",
    issueCount: 89,
    trend: "down",
    trendPercentage: 8,
    avgResolutionTime: "2.1 days"
  },
  {
    id: "waste",
    name: "Waste Management",
    description: "Overflowing bins, illegal dumping, missed collections",
    icon: Trash2,
    color: "text-civic-green-600",
    bgColor: "bg-civic-green-100",
    issueCount: 156,
    trend: "stable",
    trendPercentage: 0,
    avgResolutionTime: "1.8 days"
  },
  {
    id: "water",
    name: "Water & Sewage",
    description: "Leaks, drainage issues, water quality problems",
    icon: Droplets,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
    issueCount: 78,
    trend: "down",
    trendPercentage: 15,
    avgResolutionTime: "4.3 days"
  },
  {
    id: "parks",
    name: "Parks & Trees",
    description: "Fallen trees, damaged playground equipment, landscaping",
    icon: TreePine,
    color: "text-green-600",
    bgColor: "bg-green-100",
    issueCount: 92,
    trend: "up",
    trendPercentage: 6,
    avgResolutionTime: "3.7 days"
  },
  {
    id: "facilities",
    name: "Public Facilities",
    description: "Benches, signs, public restrooms, accessibility issues",
    icon: Building2,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
    issueCount: 134,
    trend: "stable",
    trendPercentage: 2,
    avgResolutionTime: "6.1 days"
  },
  {
    id: "parking",
    name: "Parking & Traffic",
    description: "Parking meters, traffic flow, road markings",
    icon: Car,
    color: "text-indigo-600",
    bgColor: "bg-indigo-100",
    issueCount: 65,
    trend: "down",
    trendPercentage: 11,
    avgResolutionTime: "3.2 days"
  },
  {
    id: "connectivity",
    name: "Digital Infrastructure",
    description: "Public WiFi, digital displays, smart city features",
    icon: Wifi,
    color: "text-cyan-600",
    bgColor: "bg-cyan-100",
    issueCount: 23,
    trend: "up",
    trendPercentage: 25,
    avgResolutionTime: "7.4 days"
  },
  {
    id: "emergency",
    name: "Emergency Services",
    description: "Emergency phones, fire hydrants, safety equipment",
    icon: Phone,
    color: "text-red-600",
    bgColor: "bg-red-100",
    issueCount: 41,
    trend: "stable",
    trendPercentage: 1,
    avgResolutionTime: "1.2 days"
  },
];

export default function Categories() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const navigate = useNavigate();

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    category.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    // Navigate to issues page with category filter
    setTimeout(() => {
      navigate(`/issues?category=${categoryId}`);
    }, 300);
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-3 h-3 text-red-500" />;
      case "down":
        return <TrendingUp className="w-3 h-3 text-green-500 rotate-180" />;
      default:
        return <div className="w-3 h-3 rounded-full bg-civic-grey-400" />;
    }
  };

  const getTrendText = (trend: string, percentage: number) => {
    if (trend === "stable") return "No change";
    return `${percentage}% ${trend === "up" ? "increase" : "decrease"}`;
  };

  return (
    <div className="min-h-screen bg-civic-grey-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-civic-grey-900 mb-4">
            What type of issue would you like to
            <span className="text-civic-blue-500 block">explore or report?</span>
          </h1>
          <p className="text-xl text-civic-grey-600 max-w-3xl mx-auto leading-relaxed">
            Choose from our comprehensive categories to find relevant issues in your community 
            or report a new problem that needs attention.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-civic-grey-400" />
            <Input
              placeholder="Search categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 pr-4 py-3 text-lg border-civic-grey-200 focus:border-civic-blue-500 rounded-civic shadow-civic"
            />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 text-center border-0 shadow-civic bg-white">
            <div className="text-3xl font-bold text-civic-blue-600 mb-2">
              {categories.reduce((sum, cat) => sum + cat.issueCount, 0).toLocaleString()}
            </div>
            <div className="text-civic-grey-600">Total Issues</div>
          </Card>
          <Card className="p-6 text-center border-0 shadow-civic bg-white">
            <div className="text-3xl font-bold text-civic-green-500 mb-2">72%</div>
            <div className="text-civic-grey-600">Resolved Rate</div>
          </Card>
          <Card className="p-6 text-center border-0 shadow-civic bg-white">
            <div className="text-3xl font-bold text-civic-orange-500 mb-2">3.8</div>
            <div className="text-civic-grey-600">Avg Resolution (days)</div>
          </Card>
          <Card className="p-6 text-center border-0 shadow-civic bg-white">
            <div className="text-3xl font-bold text-civic-blue-600 mb-2">24/7</div>
            <div className="text-civic-grey-600">Monitoring</div>
          </Card>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredCategories.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.id;
            
            return (
              <Card
                key={category.id}
                className={cn(
                  "group cursor-pointer border-0 shadow-civic hover:shadow-civic-lg transition-all duration-300 overflow-hidden bg-white",
                  isSelected && "ring-2 ring-civic-blue-500 scale-105"
                )}
                onClick={() => handleCategorySelect(category.id)}
              >
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={cn("p-3 rounded-xl", category.bgColor)}>
                      <Icon className={cn("w-6 h-6", category.color)} />
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm text-civic-grey-500">
                        {getTrendIcon(category.trend)}
                        <span>{getTrendText(category.trend, category.trendPercentage)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-civic-grey-900 mb-2 group-hover:text-civic-blue-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-civic-grey-600 text-sm leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-civic-grey-400" />
                        <span className="text-sm text-civic-grey-600">Open Issues</span>
                      </div>
                      <Badge variant="secondary" className="bg-civic-grey-100 text-civic-grey-700">
                        {category.issueCount}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-civic-grey-400" />
                        <span className="text-sm text-civic-grey-600">Avg Resolution</span>
                      </div>
                      <span className="text-sm font-medium text-civic-grey-700">
                        {category.avgResolutionTime}
                      </span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-6 pt-4 border-t border-civic-grey-100">
                    <Button 
                      variant="ghost" 
                      className="w-full justify-between group-hover:bg-civic-blue-50 group-hover:text-civic-blue-600 rounded-civic"
                    >
                      <span>Explore Issues</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>

                {/* Loading Overlay */}
                {isSelected && (
                  <div className="absolute inset-0 bg-civic-blue-500/10 flex items-center justify-center">
                    <div className="w-8 h-8 border-2 border-civic-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredCategories.length === 0 && (
          <Card className="p-12 text-center border-0 shadow-civic bg-white">
            <Search className="w-16 h-16 text-civic-grey-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-civic-grey-700 mb-2">No categories found</h3>
            <p className="text-civic-grey-500 mb-6">
              Try adjusting your search terms to find relevant categories.
            </p>
            <Button 
              onClick={() => setSearchQuery("")}
              className="bg-civic-blue-500 hover:bg-civic-blue-600 rounded-civic"
            >
              Show All Categories
            </Button>
          </Card>
        )}

        {/* Bottom CTA Section */}
        <div className="text-center">
          <Card className="p-8 border-0 shadow-civic bg-gradient-to-r from-civic-blue-500 to-civic-blue-600 text-white">
            <h2 className="text-2xl font-bold mb-4">
              Don't see your issue category?
            </h2>
            <p className="text-civic-blue-100 mb-6 text-lg">
              Report it anyway! Our team will categorize it appropriately and ensure it gets the attention it deserves.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/report">
                <Button 
                  size="lg"
                  className="bg-white text-civic-blue-600 hover:bg-civic-grey-50 rounded-civic px-8"
                >
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  Report New Issue
                </Button>
              </Link>
              <Link to="/issues">
                <Button 
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white/10 rounded-civic px-8"
                >
                  View All Issues
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
