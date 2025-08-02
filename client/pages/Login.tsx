import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Mail, Lock, Eye, EyeOff, User, Shield, 
  MapPin, Users, CheckCircle, ArrowRight, UserCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

type UserRole = "citizen" | "admin";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>("citizen");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      // Handle login logic here
    }, 2000);
  };

  const handleGoogleLogin = () => {
    // Handle Google OAuth login
    console.log("Google login clicked");
  };

  const handleAnonymousLogin = () => {
    // Handle anonymous login
    console.log("Anonymous login clicked");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-civic-blue-50 via-white to-civic-grey-50 flex items-center justify-center p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-civic-blue-200/30 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-civic-orange-200/20 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-civic-green-200/20 rounded-full blur-2xl"></div>
      </div>

      <div className="relative w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding & Features */}
        <div className="hidden lg:block space-y-8">
          <div>
            <Link to="/" className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-civic-blue-500 rounded-xl flex items-center justify-center shadow-civic">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-civic-grey-900">CivicTrack</span>
            </Link>
            
            <h1 className="text-4xl font-bold text-civic-grey-900 mb-4">
              Welcome Back to Your
              <span className="text-civic-blue-500 block">Community Platform</span>
            </h1>
            
            <p className="text-xl text-civic-grey-600 leading-relaxed">
              Join thousands of citizens making their neighborhoods better, one report at a time.
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-civic-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-civic-green-500" />
              </div>
              <div>
                <h3 className="font-semibold text-civic-grey-900">Real-time Updates</h3>
                <p className="text-civic-grey-600">Track your reports from submission to resolution</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-civic-blue-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-civic-blue-500" />
              </div>
              <div>
                <h3 className="font-semibold text-civic-grey-900">Community Driven</h3>
                <p className="text-civic-grey-600">Join local discussions and support initiatives</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-civic-orange-100 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-civic-orange-500" />
              </div>
              <div>
                <h3 className="font-semibold text-civic-grey-900">Secure & Private</h3>
                <p className="text-civic-grey-600">Your data is protected with enterprise-grade security</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-civic-grey-200">
            <div className="text-center">
              <div className="text-2xl font-bold text-civic-blue-600">1,247</div>
              <div className="text-sm text-civic-grey-500">Issues Resolved</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-civic-green-500">98%</div>
              <div className="text-sm text-civic-grey-500">Response Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-civic-orange-500">3,456</div>
              <div className="text-sm text-civic-grey-500">Active Users</div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full max-w-md mx-auto">
          <Card className="p-8 border-0 shadow-civic-lg bg-white/95 backdrop-blur-sm">
            <div className="mb-8 text-center lg:text-left">
              <h2 className="text-3xl font-bold text-civic-grey-900 mb-2">Sign In</h2>
              <p className="text-civic-grey-600">Choose your login method and role</p>
            </div>

            <Tabs defaultValue="account" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 bg-civic-grey-100 rounded-civic p-1">
                <TabsTrigger 
                  value="account"
                  className="rounded-civic data-[state=active]:bg-white data-[state=active]:shadow-sm"
                >
                  Account Login
                </TabsTrigger>
                <TabsTrigger 
                  value="anonymous"
                  className="rounded-civic data-[state=active]:bg-white data-[state=active]:shadow-sm"
                >
                  Anonymous
                </TabsTrigger>
              </TabsList>

              <TabsContent value="account" className="space-y-6">
                {/* Role Selection */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-civic-grey-700">Login as</label>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      type="button"
                      variant={selectedRole === "citizen" ? "default" : "outline"}
                      onClick={() => setSelectedRole("citizen")}
                      className={cn(
                        "h-auto p-4 rounded-civic flex flex-col items-center space-y-2",
                        selectedRole === "citizen"
                          ? "bg-civic-blue-500 hover:bg-civic-blue-600 text-white"
                          : "border-civic-grey-200 hover:bg-civic-grey-50"
                      )}
                    >
                      <User className="w-5 h-5" />
                      <span className="text-sm font-medium">Citizen</span>
                    </Button>
                    <Button
                      type="button"
                      variant={selectedRole === "admin" ? "default" : "outline"}
                      onClick={() => setSelectedRole("admin")}
                      className={cn(
                        "h-auto p-4 rounded-civic flex flex-col items-center space-y-2",
                        selectedRole === "admin"
                          ? "bg-civic-blue-500 hover:bg-civic-blue-600 text-white"
                          : "border-civic-grey-200 hover:bg-civic-grey-50"
                      )}
                    >
                      <Shield className="w-5 h-5" />
                      <span className="text-sm font-medium">Admin</span>
                    </Button>
                  </div>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                  {/* Email Field */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-civic-grey-700">
                      Email / Mobile Number
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-civic-grey-400" />
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email or mobile number"
                        className="pl-10 border-civic-grey-200 focus:border-civic-blue-500 rounded-civic"
                        required
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-civic-grey-700">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-civic-grey-400" />
                      <Input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="pl-10 pr-10 border-civic-grey-200 focus:border-civic-blue-500 rounded-civic"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-civic-grey-400" />
                        ) : (
                          <Eye className="h-4 w-4 text-civic-grey-400" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="remember"
                        checked={rememberMe}
                        onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                        className="border-civic-grey-300"
                      />
                      <label htmlFor="remember" className="text-sm text-civic-grey-600">
                        Remember me
                      </label>
                    </div>
                    <Link
                      to="/forgot-password"
                      className="text-sm text-civic-blue-500 hover:text-civic-blue-600 hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>

                  {/* Login Button */}
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-civic-blue-500 hover:bg-civic-blue-600 rounded-civic py-3 font-medium"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Signing In...
                      </>
                    ) : (
                      <>
                        Sign In
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>

                  {/* Divider */}
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-civic-grey-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-civic-grey-500">Or continue with</span>
                    </div>
                  </div>

                  {/* Google Login */}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleGoogleLogin}
                    className="w-full border-civic-grey-200 hover:bg-civic-grey-50 rounded-civic py-3"
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="anonymous" className="space-y-6">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-civic-blue-100 rounded-full flex items-center justify-center mx-auto">
                    <UserCheck className="w-8 h-8 text-civic-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-civic-grey-900 mb-2">
                      Anonymous Access
                    </h3>
                    <p className="text-civic-grey-600 text-sm">
                      Browse and report issues without creating an account. Limited features available.
                    </p>
                  </div>
                  
                  <div className="bg-civic-grey-50 rounded-civic p-4 text-left">
                    <h4 className="font-medium text-civic-grey-700 mb-2">Anonymous features:</h4>
                    <ul className="text-sm text-civic-grey-600 space-y-1">
                      <li>• View all community issues</li>
                      <li>• Report new issues</li>
                      <li>• Basic filtering and search</li>
                    </ul>
                  </div>

                  <Button
                    onClick={handleAnonymousLogin}
                    className="w-full bg-civic-orange-500 hover:bg-civic-orange-600 rounded-civic py-3 font-medium"
                  >
                    Continue Anonymously
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </TabsContent>
            </Tabs>

            {/* Sign Up Link */}
            <div className="mt-8 text-center">
              <p className="text-civic-grey-600">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="text-civic-blue-500 hover:text-civic-blue-600 font-medium hover:underline"
                >
                  Sign up for free
                </Link>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
