import { useState, useEffect } from "react";
import { 
  BarChart3, Users, AlertTriangle, CheckCircle, Clock, Flag, 
  TrendingUp, TrendingDown, MapPin, Search, Filter, Download,
  Eye, Edit, Trash2, MessageSquare, Calendar, Award, Target,
  Activity, FileText, Settings, Bell, RefreshCw, MoreVertical
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatusBadge } from "@/components/ui/status-badge";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DashboardStats {
  totalIssues: number;
  pendingIssues: number;
  resolvedIssues: number;
  flaggedIssues: number;
  activeUsers: number;
  responseTime: string;
  resolutionRate: number;
  newIssuesThisWeek: number;
}

interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  status: "reported" | "progress" | "resolved" | "flagged";
  priority: "low" | "medium" | "high" | "critical";
  reporter: string;
  assignee?: string;
  location: string;
  createdAt: string;
  updatedAt: string;
  upvotes: number;
  comments: number;
}

interface User {
  id: string;
  name: string;
  email: string;
  role: "citizen" | "admin";
  issuesReported: number;
  lastActive: string;
  status: "active" | "inactive" | "banned";
}

// Mock data
const mockStats: DashboardStats = {
  totalIssues: 2847,
  pendingIssues: 234,
  resolvedIssues: 2401,
  flaggedIssues: 42,
  activeUsers: 7456,
  responseTime: "2.3 hours",
  resolutionRate: 84.2,
  newIssuesThisWeek: 89
};

const mockIssues: Issue[] = [
  {
    id: "1",
    title: "Large pothole on Main Street causing traffic issues",
    description: "Deep pothole near intersection creating dangerous conditions",
    category: "Roads & Infrastructure",
    status: "progress",
    priority: "high",
    reporter: "Sarah Chen",
    assignee: "Public Works Team",
    location: "Main St & Oak Ave",
    createdAt: "2024-01-15T09:30:00Z",
    updatedAt: "2024-01-16T14:20:00Z",
    upvotes: 23,
    comments: 8
  },
  {
    id: "2",
    title: "Broken streetlight creating safety concerns",
    description: "Street lamp out for 3 weeks, pedestrians at risk",
    category: "Lighting",
    status: "reported",
    priority: "medium",
    reporter: "Mike Johnson",
    location: "Pine Street",
    createdAt: "2024-01-14T16:45:00Z",
    updatedAt: "2024-01-14T16:45:00Z",
    upvotes: 15,
    comments: 4
  },
  {
    id: "3",
    title: "Illegal dumping site needs immediate cleanup",
    description: "Large amount of waste dumped in residential area",
    category: "Waste Management",
    status: "flagged",
    priority: "critical",
    reporter: "Anonymous User",
    location: "Industrial District",
    createdAt: "2024-01-13T11:20:00Z",
    updatedAt: "2024-01-15T08:30:00Z",
    upvotes: 67,
    comments: 23
  },
  {
    id: "4",
    title: "Water main leak causing street flooding",
    description: "Underground pipe burst creating hazardous conditions",
    category: "Water & Sewage",
    status: "resolved",
    priority: "critical",
    reporter: "Emma Davis",
    assignee: "Water Department",
    location: "Central Park Area",
    createdAt: "2024-01-10T07:15:00Z",
    updatedAt: "2024-01-12T18:45:00Z",
    upvotes: 45,
    comments: 12
  }
];

const mockUsers: User[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah.chen@email.com",
    role: "citizen",
    issuesReported: 12,
    lastActive: "2024-01-16T10:30:00Z",
    status: "active"
  },
  {
    id: "2",
    name: "Mike Johnson", 
    email: "mike.j@email.com",
    role: "citizen",
    issuesReported: 8,
    lastActive: "2024-01-15T16:20:00Z",
    status: "active"
  },
  {
    id: "3",
    name: "Admin User",
    email: "admin@civictrack.com",
    role: "admin",
    issuesReported: 0,
    lastActive: "2024-01-16T09:45:00Z",
    status: "active"
  }
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState<DashboardStats>(mockStats);
  const [issues, setIssues] = useState<Issue[]>(mockIssues);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isLoading, setIsLoading] = useState(false);

  const refreshData = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // In real app, this would fetch fresh data
    }, 1000);
  };

  const handleStatusChange = (issueId: string, newStatus: Issue["status"]) => {
    setIssues(issues.map(issue => 
      issue.id === issueId 
        ? { ...issue, status: newStatus, updatedAt: new Date().toISOString() }
        : issue
    ));
  };

  const handleUserStatusChange = (userId: string, newStatus: User["status"]) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, status: newStatus }
        : user
    ));
  };

  const filteredIssues = issues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         issue.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         issue.reporter.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || issue.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "text-civic-red-600 bg-civic-red-50";
      case "high": return "text-civic-orange-600 bg-civic-orange-50";
      case "medium": return "text-civic-blue-600 bg-civic-blue-50";
      default: return "text-civic-grey-600 bg-civic-grey-50";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "reported": return <AlertTriangle className="w-4 h-4 text-civic-blue-500" />;
      case "progress": return <Clock className="w-4 h-4 text-civic-orange-500" />;
      case "resolved": return <CheckCircle className="w-4 h-4 text-civic-green-500" />;
      case "flagged": return <Flag className="w-4 h-4 text-civic-red-500" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-civic-grey-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold font-display text-civic-grey-900">Admin Dashboard</h1>
              <p className="text-civic-grey-600 mt-2">Manage and monitor CivicTrack platform activity</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button 
                variant="outline" 
                onClick={refreshData}
                disabled={isLoading}
                className="border-civic-grey-300"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Refreshing...' : 'Refresh'}
              </Button>
              <Button className="gradient-primary text-white">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="card-professional p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-civic-grey-600">Total Issues</p>
                  <p className="text-3xl font-bold text-civic-grey-900">{stats.totalIssues.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="w-4 h-4 text-civic-green-500 mr-1" />
                    <span className="text-sm text-civic-green-600">+{stats.newIssuesThisWeek} this week</span>
                  </div>
                </div>
                <div className="p-3 bg-civic-blue-100 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-civic-blue-600" />
                </div>
              </div>
            </Card>

            <Card className="card-professional p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-civic-grey-600">Pending Issues</p>
                  <p className="text-3xl font-bold text-civic-orange-600">{stats.pendingIssues}</p>
                  <div className="flex items-center mt-2">
                    <Clock className="w-4 h-4 text-civic-orange-500 mr-1" />
                    <span className="text-sm text-civic-grey-600">Avg: {stats.responseTime}</span>
                  </div>
                </div>
                <div className="p-3 bg-civic-orange-100 rounded-lg">
                  <Clock className="w-6 h-6 text-civic-orange-600" />
                </div>
              </div>
            </Card>

            <Card className="card-professional p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-civic-grey-600">Resolution Rate</p>
                  <p className="text-3xl font-bold text-civic-green-600">{stats.resolutionRate}%</p>
                  <div className="flex items-center mt-2">
                    <Award className="w-4 h-4 text-civic-green-500 mr-1" />
                    <span className="text-sm text-civic-green-600">Above target</span>
                  </div>
                </div>
                <div className="p-3 bg-civic-green-100 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-civic-green-600" />
                </div>
              </div>
            </Card>

            <Card className="card-professional p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-civic-grey-600">Active Users</p>
                  <p className="text-3xl font-bold text-civic-blue-600">{stats.activeUsers.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <Users className="w-4 h-4 text-civic-blue-500 mr-1" />
                    <span className="text-sm text-civic-blue-600">Growing</span>
                  </div>
                </div>
                <div className="p-3 bg-civic-blue-100 rounded-lg">
                  <Users className="w-6 h-6 text-civic-blue-600" />
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white rounded-xl p-2 shadow-soft">
            <TabsTrigger value="overview" className="rounded-lg">Overview</TabsTrigger>
            <TabsTrigger value="issues" className="rounded-lg">Issue Management</TabsTrigger>
            <TabsTrigger value="users" className="rounded-lg">User Management</TabsTrigger>
            <TabsTrigger value="analytics" className="rounded-lg">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              
              {/* Recent Issues */}
              <Card className="card-professional p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-civic-grey-900">Recent Issues</h3>
                  <Button variant="outline" size="sm">View All</Button>
                </div>
                <div className="space-y-4">
                  {issues.slice(0, 4).map((issue) => (
                    <div key={issue.id} className="flex items-center justify-between p-4 border border-civic-grey-200 rounded-lg">
                      <div className="flex items-center space-x-4">
                        {getStatusIcon(issue.status)}
                        <div>
                          <p className="font-medium text-civic-grey-900 text-sm">{issue.title}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={`text-xs px-2 py-1 ${getPriorityColor(issue.priority)}`}>
                              {issue.priority}
                            </Badge>
                            <span className="text-xs text-civic-grey-500">{issue.reporter}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="card-professional p-6">
                <h3 className="text-lg font-semibold text-civic-grey-900 mb-6">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Button className="gradient-primary text-white h-auto p-4 flex flex-col items-center space-y-2">
                    <AlertTriangle className="w-6 h-6" />
                    <span className="text-sm">Review Flagged</span>
                    <span className="text-xs opacity-90">{stats.flaggedIssues} items</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2 border-civic-green-300 text-civic-green-600">
                    <CheckCircle className="w-6 h-6" />
                    <span className="text-sm">Mark Resolved</span>
                    <span className="text-xs opacity-75">Bulk action</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2 border-civic-orange-300 text-civic-orange-600">
                    <Users className="w-6 h-6" />
                    <span className="text-sm">User Reports</span>
                    <span className="text-xs opacity-75">View details</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2 border-civic-blue-300 text-civic-blue-600">
                    <BarChart3 className="w-6 h-6" />
                    <span className="text-sm">Analytics</span>
                    <span className="text-xs opacity-75">Full report</span>
                  </Button>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="issues" className="space-y-6">
            
            {/* Filters */}
            <Card className="card-professional p-6">
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="flex flex-col sm:flex-row gap-4 flex-1">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-civic-grey-400" />
                    <Input
                      placeholder="Search issues..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="reported">Reported</SelectItem>
                      <SelectItem value="progress">In Progress</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                      <SelectItem value="flagged">Flagged</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    More Filters
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </Card>

            {/* Issues Table */}
            <Card className="card-professional">
              <div className="p-6 border-b border-civic-grey-200">
                <h3 className="text-lg font-semibold text-civic-grey-900">
                  Issues ({filteredIssues.length})
                </h3>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Issue</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Reporter</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredIssues.map((issue) => (
                      <TableRow key={issue.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium text-civic-grey-900">{issue.title}</p>
                            <p className="text-sm text-civic-grey-500 mt-1">{issue.category}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={issue.status} size="sm" />
                        </TableCell>
                        <TableCell>
                          <Badge className={`text-xs ${getPriorityColor(issue.priority)}`}>
                            {issue.priority}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-civic-grey-700">{issue.reporter}</TableCell>
                        <TableCell>
                          <div className="flex items-center text-civic-grey-700">
                            <MapPin className="w-3 h-3 mr-1 text-civic-grey-400" />
                            {issue.location}
                          </div>
                        </TableCell>
                        <TableCell className="text-civic-grey-600">
                          {new Date(issue.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Select
                              value={issue.status}
                              onValueChange={(value) => handleStatusChange(issue.id, value as Issue["status"])}
                            >
                              <SelectTrigger className="w-32 h-8">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="reported">Reported</SelectItem>
                                <SelectItem value="progress">In Progress</SelectItem>
                                <SelectItem value="resolved">Resolved</SelectItem>
                                <SelectItem value="flagged">Flagged</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card className="card-professional">
              <div className="p-6 border-b border-civic-grey-200">
                <h3 className="text-lg font-semibold text-civic-grey-900">
                  User Management ({users.length})
                </h3>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Issues Reported</TableHead>
                      <TableHead>Last Active</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium text-civic-grey-900">{user.name}</p>
                            <p className="text-sm text-civic-grey-500">{user.email}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-civic-grey-700">{user.issuesReported}</TableCell>
                        <TableCell className="text-civic-grey-600">
                          {new Date(user.lastActive).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={user.status === "active" ? "default" : user.status === "banned" ? "destructive" : "secondary"}
                          >
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Select
                              value={user.status}
                              onValueChange={(value) => handleUserStatusChange(user.id, value as User["status"])}
                            >
                              <SelectTrigger className="w-28 h-8">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="active">Active</SelectItem>
                                <SelectItem value="inactive">Inactive</SelectItem>
                                <SelectItem value="banned">Banned</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="card-professional p-6">
                <h3 className="text-lg font-semibold text-civic-grey-900 mb-4">Issue Trends</h3>
                <div className="h-64 flex items-center justify-center bg-civic-grey-50 rounded-lg">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 text-civic-grey-400 mx-auto mb-2" />
                    <p className="text-civic-grey-600">Chart will be rendered here</p>
                    <p className="text-sm text-civic-grey-500">Integration with charting library needed</p>
                  </div>
                </div>
              </Card>

              <Card className="card-professional p-6">
                <h3 className="text-lg font-semibold text-civic-grey-900 mb-4">Response Times</h3>
                <div className="h-64 flex items-center justify-center bg-civic-grey-50 rounded-lg">
                  <div className="text-center">
                    <Activity className="w-12 h-12 text-civic-grey-400 mx-auto mb-2" />
                    <p className="text-civic-grey-600">Performance metrics</p>
                    <p className="text-sm text-civic-grey-500">Real-time analytics dashboard</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Summary Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="card-professional p-6 text-center">
                <Target className="w-8 h-8 text-civic-blue-600 mx-auto mb-4" />
                <h4 className="text-2xl font-bold text-civic-grey-900">84.2%</h4>
                <p className="text-civic-grey-600">Resolution Rate</p>
                <p className="text-sm text-civic-green-600 mt-2">↑ 5.2% from last month</p>
              </Card>

              <Card className="card-professional p-6 text-center">
                <Clock className="w-8 h-8 text-civic-orange-600 mx-auto mb-4" />
                <h4 className="text-2xl font-bold text-civic-grey-900">2.3h</h4>
                <p className="text-civic-grey-600">Avg Response Time</p>
                <p className="text-sm text-civic-green-600 mt-2">↓ 0.7h improvement</p>
              </Card>

              <Card className="card-professional p-6 text-center">
                <Users className="w-8 h-8 text-civic-green-600 mx-auto mb-4" />
                <h4 className="text-2xl font-bold text-civic-grey-900">98.5%</h4>
                <p className="text-civic-grey-600">User Satisfaction</p>
                <p className="text-sm text-civic-green-600 mt-2">↑ 2.1% increase</p>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
