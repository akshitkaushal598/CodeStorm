import { Link } from "react-router-dom";
import { ArrowLeft, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface PlaceholderProps {
  title: string;
  description: string;
  backTo?: string;
  backLabel?: string;
}

export function Placeholder({ title, description, backTo = "/", backLabel = "Back to Home" }: PlaceholderProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-civic-blue-50 via-white to-civic-blue-100 flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center border-0 shadow-xl bg-white/90 backdrop-blur-sm">
        <div className="w-16 h-16 mx-auto bg-civic-blue-100 rounded-full flex items-center justify-center mb-6">
          <Construction className="w-8 h-8 text-civic-blue-500" />
        </div>
        
        <h1 className="text-2xl font-bold text-civic-grey-900 mb-4">
          {title}
        </h1>
        
        <p className="text-civic-grey-600 mb-8">
          {description}
        </p>
        
        <div className="space-y-3">
          <Link to={backTo}>
            <Button className="w-full bg-civic-blue-500 hover:bg-civic-blue-600">
              <ArrowLeft className="w-4 h-4 mr-2" />
              {backLabel}
            </Button>
          </Link>
          
          <p className="text-sm text-civic-grey-500">
            Continue prompting to have this page developed with full functionality!
          </p>
        </div>
      </Card>
    </div>
  );
}

// Individual placeholder components
export function LoginPage() {
  return (
    <Placeholder
      title="Login & Registration"
      description="This page will include verified and anonymous login options, with role-based access for Citizens and Admins."
    />
  );
}

export function ReportIssuePage() {
  return (
    <Placeholder
      title="Report an Issue"
      description="Multi-step form with image upload, location input, category selection, and live preview functionality."
    />
  );
}

export function IssuesPage() {
  return (
    <Placeholder
      title="Issue Dashboard"
      description="Grid/List view with filters by category, status, and distance. Toggle between Map View and List View."
    />
  );
}

export function IssueDetailPage() {
  return (
    <Placeholder
      title="Issue Details"
      description="Detailed view with image carousel, mini map, status timeline, comments thread, and spam reporting."
      backTo="/issues"
      backLabel="Back to Issues"
    />
  );
}

export function AdminPage() {
  return (
    <Placeholder
      title="Admin Dashboard"
      description="Comprehensive admin panel for managing flagged issues, viewing analytics, and moderating content."
    />
  );
}

export function ProfilePage() {
  return (
    <Placeholder
      title="User Profile"
      description="View submitted reports, track status changes, and update profile settings."
    />
  );
}
