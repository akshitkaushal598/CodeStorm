import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Search, Filter, Grid3X3, List, MapPin, Calendar, 
  Eye, MessageSquare, ThumbsUp, ChevronDown, RotateCcw,
  Navigation, Trash2, Wrench, Lightbulb, Droplets, TreePine, Car, Building2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { StatusBadge } from "@/components/ui/status-badge";
import { cn } from "@/lib/utils";

type ViewMode = "grid" | "list";
type IssueStatus = "reported" | "progress" | "resolved" | "flagged";

interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  status: IssueStatus;
  image: string;
  distance: number;
  reportDate: string;
  upvotes: number;
  comments: number;
  reporter: string;
  location: string;
}

// Updated mock data with corrected images and Indian context
const mockIssues: Issue[] = [
  {
    id: "1",
    title: "Massive pothole causing vehicle damage near Andheri Station",
    description: "Deep pothole on Western Express Highway near Andheri Metro Station. Multiple vehicles damaged during monsoon when water hides the crater.",
    category: "Roads & Infrastructure",
    status: "reported",
    image: "https://images.pexels.com/photos/11849379/pexels-photo-11849379.jpeg",
    distance: 1.2,
    reportDate: "2024-01-15",
    upvotes: 34,
    comments: 12,
    reporter: "Priya Sharma",
    location: "Andheri West, Mumbai"
  },
  {
    id: "2", 
    title: "Street light completely broken and hanging dangerously",
    description: "Main street lamp damaged and hanging at dangerous angle near bus stop. Creating safety hazard for commuters and pedestrians.",
    category: "Street Lighting",
    status: "progress",
    image: "https://images.pexels.com/photos/20852351/pexels-photo-20852351.jpeg",
    distance: 0.8,
    reportDate: "2024-01-10",
    upvotes: 28,
    comments: 8,
    reporter: "Rajesh Kumar",
    location: "Connaught Place, Delhi"
  },
  {
    id: "3",
    title: "Garbage overflow in Koramangala market area",
    description: "Community waste bins overflowing for 5 days. Stray dogs spreading garbage across the street affecting local businesses.",
    category: "Waste Management",
    status: "resolved",
    image: "https://images.pexels.com/photos/12530983/pexels-photo-12530983.jpeg",
    distance: 2.1,
    reportDate: "2024-01-08",
    upvotes: 45,
    comments: 15,
    reporter: "Sneha Reddy",
    location: "Koramangala, Bangalore"
  },
  {
    id: "4",
    title: "Water pipe burst flooding T. Nagar main road",
    description: "Underground water main leaked causing road flooding. Emergency services deployed but traffic severely affected during peak hours.",
    category: "Water & Sewage",
    status: "progress",
    image: "https://images.pexels.com/photos/18274115/pexels-photo-18274115.jpeg",
    distance: 3.5,
    reportDate: "2024-01-12",
    upvotes: 52,
    comments: 23,
    reporter: "Arjun Patel",
    location: "T. Nagar, Chennai"
  },
  {
    id: "5",
    title: "Traffic chaos at Sector 5 Salt Lake signal",
    description: "Traffic light malfunction during rush hour causing massive jams. Office goers and school children affected badly.",
    category: "Traffic Management",
    status: "reported",
    image: "https://images.pexels.com/photos/5414587/pexels-photo-5414587.jpeg",
    distance: 0.9,
    reportDate: "2024-01-14",
    upvotes: 67,
    comments: 31,
    reporter: "Amit Ghosh",
    location: "Salt Lake, Kolkata"
  },
  {
    id: "6",
    title: "Playground swings broken with rusted chains - safety hazard",
    description: "Multiple swing sets with broken chains and rusted equipment in children's park. Immediate safety concern for kids during school hours and weekends.",
    category: "Parks & Recreation",
    status: "flagged",
    image: "https://images.pexels.com/photos/10846762/pexels-photo-10846762.jpeg",
    distance: 1.7,
    reportDate: "2024-01-09",
    upvotes: 39,
    comments: 18,
    reporter: "Kavita Singh",
    location: "Lodhi Gardens, Delhi"
  },
  {
    id: "7",
    title: "Overflowing drain near Bandra Railway Station",
    description: "Monsoon water not draining from subway entrance. Commuters forced to wade through dirty water during office hours.",
    category: "Drainage System",
    status: "progress",
    image: "https://images.pexels.com/photos/26202074/pexels-photo-26202074.jpeg",
    distance: 2.3,
    reportDate: "2024-01-11",
    upvotes: 41,
    comments: 14,
    reporter: "Vikram Iyer",
    location: "Bandra West, Mumbai"
  },
  {
    id: "8",
    title: "Colorful playground equipment needs maintenance",
    description: "Children's play area equipment showing wear and tear. Slides and climbing frames need immediate attention for safety compliance.",
    category: "Public Facilities",
    status: "reported",
    image: "https://images.pexels.com/photos/18830101/pexels-photo-18830101.jpeg",
    distance: 4.8,
    reportDate: "2024-01-13",
    upvotes: 22,
    comments: 7,
    reporter: "Meera Joshi",
    location: "Whitefield, Bangalore"
  }
];

const categoryIcons = {
  "Roads & Infrastructure": Wrench,
  "Street Lighting": Lightbulb,
  "Waste Management": Trash2,
  "Water & Sewage": Droplets,
  "Parks & Recreation": TreePine,
  "Public Facilities": Building2,
  "Traffic Management": Car,
  "Drainage System": Navigation,
};

export default function Issues() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [distanceRange, setDistanceRange] = useState([5]); // Default to 5km
  const [issues, setIssues] = useState<Issue[]>(mockIssues);
  const [isLoading, setIsLoading] = useState(false);

  // Filter issues based on current filters
  const filteredIssues = issues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         issue.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         issue.reporter.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         issue.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || issue.category === selectedCategory;
    const matchesStatus = selectedStatus === "all" || issue.status === selectedStatus;
    const withinDistance = issue.distance <= distanceRange[0];
    
    return matchesSearch && matchesCategory && matchesStatus && withinDistance;
  });

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedStatus("all");
    setDistanceRange([5]);
  };

  const categories = ["all", ...Array.from(new Set(issues.map(issue => issue.category)))];

  return (
    <div className="min-h-screen bg-civic-grey-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Header Section */}
        <div className="mb-8">
          <div className="text-center mb-8">
            <Badge className="bg-civic-blue-100 text-civic-blue-700 border-civic-blue-200 mb-4 px-6 py-2 text-lg font-medium">
              <Eye className="w-5 h-5 mr-2" />
              GOVERNMENT OF INDIA - CIVIC ISSUES PORTAL
            </Badge>
            <h1 className="text-4xl font-bold font-display text-civic-grey-900 mb-4">
              Community Issues Across India
            </h1>
            <p className="text-xl text-civic-grey-600 max-w-3xl mx-auto">
              Official Government Platform for tracking and engaging with local infrastructure reports 
              from Mumbai to Delhi, Bangalore to Chennai. Your voice matters in building better communities.
            </p>
          </div>

          {/* Government Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="card-professional p-6 text-center bg-gradient-to-br from-blue-50 to-blue-100 border-l-4 border-l-blue-500">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {issues.length}
              </div>
              <div className="text-civic-grey-600 font-semibold">Total Issues Reported</div>
              <div className="text-sm text-blue-600 mt-1">Across India</div>
            </Card>
            <Card className="card-professional p-6 text-center bg-gradient-to-br from-orange-50 to-orange-100 border-l-4 border-l-orange-500">
              <div className="text-3xl font-bold text-orange-600 mb-2">
                {issues.filter(i => i.status === 'progress').length}
              </div>
              <div className="text-civic-grey-600 font-semibold">Under Government Review</div>
              <div className="text-sm text-orange-600 mt-1">Being Processed</div>
            </Card>
            <Card className="card-professional p-6 text-center bg-gradient-to-br from-green-50 to-green-100 border-l-4 border-l-green-500">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {issues.filter(i => i.status === 'resolved').length}
              </div>
              <div className="text-civic-grey-600 font-semibold">Successfully Resolved</div>
              <div className="text-sm text-green-600 mt-1">Government Action</div>
            </Card>
            <Card className="card-professional p-6 text-center bg-gradient-to-br from-purple-50 to-purple-100 border-l-4 border-l-purple-500">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {Math.round(issues.reduce((sum, issue) => sum + issue.upvotes, 0) / issues.length)}
              </div>
              <div className="text-civic-grey-600 font-semibold">Avg Citizen Support</div>
              <div className="text-sm text-purple-600 mt-1">Community Engagement</div>
            </Card>
          </div>
        </div>

        {/* Enhanced Filters Section */}
        <Card className="card-professional p-6 mb-8 border-l-4 border-l-civic-blue-500">
          <div className="space-y-4">
            {/* Search and View Toggle Row */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-3 h-4 w-4 text-civic-grey-400" />
                <Input
                  placeholder="Search by issue, location, or reporter name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-civic-grey-200 focus:border-civic-blue-500 rounded-xl text-base py-3"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "rounded-xl px-4 py-2 font-bold",
                    viewMode === "grid" 
                      ? "bg-civic-blue-500 hover:bg-civic-blue-600 text-white" 
                      : "border-civic-grey-200 hover:bg-civic-grey-100"
                  )}
                >
                  <Grid3X3 className="w-4 h-4 mr-2" />
                  Grid View
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "rounded-xl px-4 py-2 font-bold",
                    viewMode === "list"
                      ? "bg-civic-blue-500 hover:bg-civic-blue-600 text-white"
                      : "border-civic-grey-200 hover:bg-civic-grey-100"
                  )}
                >
                  <List className="w-4 h-4 mr-2" />
                  List View
                </Button>
              </div>
            </div>

            {/* Filter Controls Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Category Filter */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-civic-grey-700">Issue Category</label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="rounded-xl border-civic-grey-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>
                        {category === "all" ? "All Categories" : category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Status Filter */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-civic-grey-700">Government Status</label>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="rounded-xl border-civic-grey-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="reported">Newly Reported</SelectItem>
                    <SelectItem value="progress">Under Review</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="flagged">Flagged for Review</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Distance Filter - Updated to max 5km */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-civic-grey-700">
                  Distance: {distanceRange[0]} km radius
                </label>
                <Slider
                  value={distanceRange}
                  onValueChange={setDistanceRange}
                  max={5}
                  min={1}
                  step={0.5}
                  className="w-full"
                />
                <div className="text-xs text-civic-grey-500">Maximum 5km radius</div>
              </div>

              {/* Reset Filters */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-civic-grey-700 opacity-0">Reset</label>
                <Button
                  variant="outline"
                  onClick={resetFilters}
                  className="w-full rounded-xl border-civic-grey-200 hover:bg-civic-grey-100 font-bold"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset Filters
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Results Info */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-civic-grey-600 font-medium">
            Showing <span className="font-bold text-civic-blue-600">{filteredIssues.length}</span> of <span className="font-bold text-civic-blue-600">{issues.length}</span> government tracked issues
          </p>
          <Select defaultValue="recent">
            <SelectTrigger className="w-48 rounded-xl border-civic-grey-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="distance">Closest First</SelectItem>
              <SelectItem value="upvotes">Highest Priority</SelectItem>
              <SelectItem value="comments">Most Discussed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Enhanced Issues Grid/List */}
        <div className={cn(
          "gap-8",
          viewMode === "grid" 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
            : "space-y-6"
        )}>
          {filteredIssues.map((issue) => {
            const CategoryIcon = categoryIcons[issue.category as keyof typeof categoryIcons] || Navigation;
            
            return (
              <Link key={issue.id} to={`/issues/${issue.id}`}>
                <Card className={cn(
                  "overflow-hidden border-0 shadow-medium hover:shadow-large transition-all duration-300 cursor-pointer group bg-white border-l-4 border-l-civic-blue-400",
                  viewMode === "list" ? "flex" : ""
                )}>
                  {/* Image */}
                  <div className={cn(
                    "relative overflow-hidden",
                    viewMode === "grid" ? "h-56" : "w-64 flex-shrink-0"
                  )}>
                    <img
                      src={issue.image}
                      alt={issue.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <StatusBadge status={issue.status} size="sm" />
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-white/90 text-civic-grey-700 backdrop-blur-sm font-semibold">
                        <CategoryIcon className="w-3 h-3 mr-1" />
                        {issue.category}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <div className="flex items-center text-sm mb-1 font-medium">
                        <MapPin className="w-3 h-3 mr-1" />
                        {issue.location}
                      </div>
                      <div className="text-xs opacity-90 font-medium">
                        Reported by {issue.reporter}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1">
                    <h3 className="font-bold text-civic-grey-900 mb-3 group-hover:text-civic-blue-600 transition-colors text-lg leading-tight">
                      {issue.title}
                    </h3>
                    <p className="text-civic-grey-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                      {issue.description}
                    </p>

                    {/* Metadata */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-4 text-sm text-civic-grey-500">
                        <div className="flex items-center gap-1 font-medium">
                          <MapPin className="w-4 h-4" />
                          <span>{issue.distance} km away</span>
                        </div>
                        <div className="flex items-center gap-1 font-medium">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(issue.reportDate).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1 bg-civic-green-50 text-civic-green-600 px-3 py-1 rounded-lg font-bold">
                            <ThumbsUp className="w-3 h-3" />
                            <span>{issue.upvotes}</span>
                          </div>
                          <div className="flex items-center gap-1 bg-civic-blue-50 text-civic-blue-600 px-3 py-1 rounded-lg font-bold">
                            <MessageSquare className="w-3 h-3" />
                            <span>{issue.comments}</span>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-civic-grey-600 border-civic-grey-300 font-semibold">
                          <Eye className="w-3 h-3 mr-1" />
                          View Details
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Load More Button */}
        {!isLoading && filteredIssues.length > 0 && (
          <div className="flex justify-center mt-12">
            <Button 
              variant="outline" 
              size="lg"
              className="rounded-xl border-civic-grey-200 hover:bg-civic-grey-100 px-8 py-3 text-lg font-bold"
              onClick={() => {
                setIsLoading(true);
                setTimeout(() => setIsLoading(false), 1000);
              }}
            >
              Load More Government Issues
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}

        {/* Empty State */}
        {filteredIssues.length === 0 && (
          <Card className="card-professional p-12 text-center border-l-4 border-l-civic-red-500">
            <Filter className="w-16 h-16 text-civic-grey-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-civic-grey-700 mb-2">No Government Issues Found</h3>
            <p className="text-civic-grey-500 mb-6">
              Try adjusting your filters or search terms to find relevant issues in your area.
            </p>
            <Button 
              onClick={resetFilters}
              className="bg-civic-blue-500 hover:bg-civic-blue-600 rounded-xl font-bold"
            >
              Reset All Filters
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
