import { useState } from "react";
import SimpleMap from "../components/SimpleMap";
import { useNavigate } from "react-router-dom";
import { 
  MapPin, Camera, Upload, ChevronRight, Check, AlertTriangle, 
  Clock, FileImage, X, Plus, Navigation, Building2, Car, 
  Lightbulb, Trash2, Droplets, TreePine, Phone, Wifi, CreditCard, Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

interface FormData {
  title: string;
  description: string;
  category: string;
  location: string;
  images: File[];
  priority: string;
  anonymous: boolean;
  contactNumber: string;
  aadharNumber: string;
  aadharVerified: boolean;
}

const categories = [
  { value: "roads", label: "Roads & Infrastructure", icon: Car, color: "bg-blue-100 text-blue-700" },
  { value: "lighting", label: "Street Lighting", icon: Lightbulb, color: "bg-yellow-100 text-yellow-700" },
  { value: "waste", label: "Waste Management", icon: Trash2, color: "bg-green-100 text-green-700" },
  { value: "water", label: "Water & Sewage", icon: Droplets, color: "bg-cyan-100 text-cyan-700" },
  { value: "parks", label: "Parks & Trees", icon: TreePine, color: "bg-emerald-100 text-emerald-700" },
  { value: "facilities", label: "Public Facilities", icon: Building2, color: "bg-purple-100 text-purple-700" },
  { value: "connectivity", label: "Digital Infrastructure", icon: Wifi, color: "bg-indigo-100 text-indigo-700" },
  { value: "emergency", label: "Emergency Services", icon: Phone, color: "bg-red-100 text-red-700" },
];

export default function ReportIssue() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifyingAadhar, setIsVerifyingAadhar] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    title: "",
    description: "",
    category: "",
    location: "",
    images: [],
    priority: "medium",
    anonymous: false,
    contactNumber: "",
    aadharNumber: "",
    aadharVerified: false
  });

  const steps = [
    { number: 1, title: "Issue Details", description: "What's the problem?" },
    { number: 2, title: "Location & Evidence", description: "Where and visual proof" },
    { number: 3, title: "Identity Verification", description: "Aadhar & contact details" }
  ];

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (formData.images.length + files.length <= 3) {
      handleInputChange("images", [...formData.images, ...files]);
    }
  };

  const removeImage = (index: number) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    handleInputChange("images", newImages);
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        handleInputChange("location", `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
      }, (error) => {
        console.log("Location access denied");
      });
    }
  };

  const verifyAadhar = () => {
    if (formData.aadharNumber.length === 12) {
      setIsVerifyingAadhar(true);
      // Simulate Aadhar verification
      setTimeout(() => {
        setIsVerifyingAadhar(false);
        handleInputChange("aadharVerified", true);
      }, 2000);
    }
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('http://localhost:3001/api/report-issue', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          location: formData.location,
        }),
      });
      const data = await response.json();
      setIsSubmitting(false);
      if (response.ok) {
        alert('Issue reported successfully to Government of India! You will receive SMS updates on your registered mobile number.');
        navigate('/issues');
      } else {
        alert(data.error || 'Failed to report issue.');
      }
    } catch (error) {
      setIsSubmitting(false);
      alert('Network error. Please try again.');
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.title.trim() && formData.description.trim() && formData.category;
      case 2:
        return formData.location.trim() && formData.images.length > 0;
      case 3:
        return formData.anonymous || (formData.contactNumber.trim() && formData.aadharVerified);
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-civic-grey-50 via-white to-civic-blue-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Enhanced Government Header */}
        <div className="text-center mb-12">
          <Badge className="bg-gradient-to-r from-orange-100 to-green-100 text-civic-grey-800 border-2 border-civic-blue-200 mb-6 px-8 py-3 text-lg font-bold">
            <Shield className="w-6 h-6 mr-3 text-orange-500" />
            GOVERNMENT OF INDIA - OFFICIAL ISSUE REPORTING
            <AlertTriangle className="w-6 h-6 ml-3 text-red-500" />
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-black font-display text-civic-grey-900 mb-4">
            Report Civic Issues to Government
          </h1>
          <p className="text-xl text-civic-grey-600 max-w-3xl mx-auto font-medium">
            Official Government of India platform for reporting civic issues. Your report will be directly 
            sent to the concerned Municipal Corporation for immediate action.
          </p>
        </div>

        {/* Enhanced Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center text-sm font-black transition-all duration-300 border-2 ${
                    currentStep >= step.number 
                      ? 'bg-gradient-to-br from-civic-blue-500 to-civic-blue-600 text-white shadow-xl border-civic-blue-700' 
                      : 'bg-civic-grey-200 text-civic-grey-500 border-civic-grey-300'
                  }`}>
                    {currentStep > step.number ? <Check className="w-6 h-6" /> : step.number}
                  </div>
                  <div className="mt-3 text-center">
                    <p className={`text-sm font-bold ${currentStep >= step.number ? 'text-civic-blue-600' : 'text-civic-grey-500'}`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-civic-grey-500 font-medium">{step.description}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-20 h-2 mx-6 rounded transition-all duration-300 ${
                    currentStep > step.number ? 'bg-civic-blue-500' : 'bg-civic-grey-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Form Steps */}
        <Card className="card-professional p-8 mb-8 border-2 border-civic-blue-200">
          
          {/* Step 1: Issue Details */}
          {currentStep === 1 && (
            <div className="space-y-6 fade-in">
              <h2 className="text-3xl font-black text-civic-grey-900 mb-6">What's the civic issue?</h2>
              
              {/* Issue Title */}
              <div>
                <label className="block text-sm font-bold text-civic-grey-700 mb-2">
                  Issue Title *
                </label>
                <Input
                  placeholder="e.g., Large pothole on MG Road causing vehicle damage"
                  value={formData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  className="w-full text-lg py-4 border-2 border-civic-grey-200 focus:border-civic-blue-500 rounded-xl font-medium"
                />
              </div>

              {/* Category Selection */}
              <div>
                <label className="block text-sm font-bold text-civic-grey-700 mb-3">
                  Issue Category *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    return (
                      <button
                        key={category.value}
                        type="button"
                        onClick={() => handleInputChange("category", category.value)}
                        className={`p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center space-y-2 ${
                          formData.category === category.value
                            ? 'border-civic-blue-500 bg-civic-blue-50 shadow-xl scale-105'
                            : 'border-civic-grey-200 hover:border-civic-blue-300 hover:bg-civic-blue-50'
                        }`}
                      >
                        <div className={`p-3 rounded-lg ${category.color}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-bold text-center">{category.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-bold text-civic-grey-700 mb-2">
                  Detailed Description *
                </label>
                <Textarea
                  placeholder="Describe the issue in detail for government review. Include safety concerns, impact on community, and urgency level..."
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  className="w-full min-h-[120px] text-base border-2 border-civic-grey-200 focus:border-civic-blue-500 rounded-xl font-medium"
                />
                <p className="text-sm text-civic-grey-500 mt-2 font-medium">
                  {formData.description.length}/500 characters - This will be sent to government authorities
                </p>
              </div>

              {/* Priority Level */}
              <div>
                <label className="block text-sm font-bold text-civic-grey-700 mb-2">
                  Government Priority Level
                </label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange("priority", value)}>
                  <SelectTrigger className="w-full border-2 border-civic-grey-200 focus:border-civic-blue-500 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low Priority - Regular maintenance cycle</SelectItem>
                    <SelectItem value="medium">Medium Priority - Government attention needed</SelectItem>
                    <SelectItem value="high">High Priority - Immediate government action required</SelectItem>
                    <SelectItem value="critical">Critical Priority - Emergency government response needed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {/* Step 2: Location & Images */}
          {currentStep === 2 && (
            <div className="space-y-6 fade-in">
              <h2 className="text-3xl font-black text-civic-grey-900 mb-6">Location & Visual Evidence</h2>
              
              {/* Location with Google Map */}
              <div>
                <label className="block text-sm font-bold text-civic-grey-700 mb-2">
                  Select Location on Map *
                </label>
                <SimpleMap onLocationSelect={(loc) => handleInputChange("location", `${loc.lat}, ${loc.lng}`)} />
                <div className="flex gap-3 mt-4">
                  <Input
                    placeholder="Or enter address/landmark manually"
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    className="flex-1 text-base py-4 border-2 border-civic-grey-200 focus:border-civic-blue-500 rounded-xl font-medium"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={getCurrentLocation}
                    className="px-6 border-2 border-civic-blue-500 text-civic-blue-600 hover:bg-civic-blue-50 rounded-xl font-bold"
                  >
                    <Navigation className="w-5 h-5 mr-2" />
                    GPS Location
                  </Button>
                </div>
                <p className="text-sm text-civic-grey-500 mt-2 font-medium">
                  You can select a location on the map, use GPS, or enter it manually.
                </p>
              </div>

              {/* Enhanced Image Upload */}
              <div>
                <label className="block text-sm font-bold text-civic-grey-700 mb-3">
                  Upload Photo Evidence * (Required for Government Verification)
                </label>
                
                {/* Uploaded Images Preview */}
                {formData.images.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {formData.images.map((file, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`Evidence ${index + 1}`}
                          className="w-full h-40 object-cover rounded-xl border-2 border-civic-grey-200 shadow-lg"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-2 right-2 w-8 h-8 bg-civic-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded-lg text-xs font-bold">
                          Evidence {index + 1}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Upload Button */}
                {formData.images.length < 3 && (
                  <div className="border-2 border-dashed border-civic-blue-300 rounded-xl p-8 text-center hover:border-civic-blue-500 hover:bg-civic-blue-50 transition-all duration-300 bg-civic-blue-25">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      <Camera className="w-16 h-16 text-civic-blue-500 mx-auto mb-4" />
                      <p className="text-civic-blue-600 font-bold mb-2 text-lg">
                        Upload Photo Evidence for Government Review
                      </p>
                      <p className="text-sm text-civic-grey-600 font-medium">
                        Clear photos help government teams understand and resolve issues faster
                      </p>
                      <p className="text-xs text-civic-grey-500 mt-2">
                        PNG, JPG up to 10MB each • Maximum 3 photos • Required for verification
                      </p>
                    </label>
                  </div>
                )}
                
                {formData.images.length === 0 && (
                  <div className="bg-civic-orange-50 border-2 border-civic-orange-200 rounded-xl p-4 mt-4">
                    <p className="text-civic-orange-700 font-bold text-sm">
                      ⚠️ Photo evidence is mandatory for government verification of your issue
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Enhanced Identity Verification */}
          {currentStep === 3 && (
            <div className="space-y-6 fade-in">
              <h2 className="text-3xl font-black text-civic-grey-900 mb-6">Government Identity Verification</h2>
              
              {/* Anonymous Reporting Option */}
              <div className="bg-civic-blue-50 border-2 border-civic-blue-200 rounded-xl p-6">
                <div className="flex items-start space-x-4">
                  <Checkbox
                    id="anonymous"
                    checked={formData.anonymous}
                    onCheckedChange={(checked) => handleInputChange("anonymous", checked)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <label htmlFor="anonymous" className="text-sm font-bold text-civic-grey-700 block mb-2">
                      Submit anonymously (Skip identity verification)
                    </label>
                    <p className="text-sm text-civic-grey-600 font-medium">
                      Anonymous reports are accepted but may receive lower priority from government authorities. 
                      Verified reports with Aadhar get faster government response.
                    </p>
                  </div>
                </div>
              </div>

              {/* Aadhar Verification */}
              {!formData.anonymous && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-orange-50 to-green-50 border-2 border-civic-blue-200 rounded-xl p-6">
                    <div className="flex items-center mb-4">
                      <CreditCard className="w-6 h-6 text-civic-blue-600 mr-3" />
                      <h3 className="text-lg font-black text-civic-grey-900">Aadhar Verification (Recommended)</h3>
                    </div>
                    <p className="text-sm text-civic-grey-600 mb-4 font-medium">
                      Verify your identity with Aadhar for priority government response and SMS updates on issue resolution.
                    </p>
                    
                    <div className="flex gap-3">
                      <Input
                        placeholder="Enter 12-digit Aadhar number"
                        value={formData.aadharNumber}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '').slice(0, 12);
                          handleInputChange("aadharNumber", value);
                        }}
                        className="flex-1 text-base py-3 border-2 border-civic-grey-200 focus:border-civic-blue-500 rounded-xl font-medium"
                        maxLength={12}
                      />
                      <Button
                        type="button"
                        onClick={verifyAadhar}
                        disabled={formData.aadharNumber.length !== 12 || isVerifyingAadhar || formData.aadharVerified}
                        className={`px-6 rounded-xl font-bold ${
                          formData.aadharVerified 
                            ? 'bg-civic-green-500 hover:bg-civic-green-600 text-white' 
                            : 'bg-civic-blue-500 hover:bg-civic-blue-600 text-white'
                        }`}
                      >
                        {isVerifyingAadhar ? (
                          <>
                            <Clock className="w-4 h-4 mr-2 animate-spin" />
                            Verifying...
                          </>
                        ) : formData.aadharVerified ? (
                          <>
                            <Check className="w-4 h-4 mr-2" />
                            Verified
                          </>
                        ) : (
                          <>
                            <Shield className="w-4 h-4 mr-2" />
                            Verify Aadhar
                          </>
                        )}
                      </Button>
                    </div>
                    
                    {formData.aadharVerified && (
                      <div className="mt-4 bg-civic-green-100 border-2 border-civic-green-300 rounded-xl p-4">
                        <div className="flex items-center">
                          <Check className="w-5 h-5 text-civic-green-600 mr-2" />
                          <span className="text-civic-green-700 font-bold">
                            Aadhar verified successfully! Your report will get priority government attention.
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Contact Number */}
                  <div>
                    <label className="block text-sm font-bold text-civic-grey-700 mb-2">
                      Mobile Number for Government Updates *
                    </label>
                    <Input
                      placeholder="Enter your mobile number (e.g., +91 98765 43210)"
                      value={formData.contactNumber}
                      onChange={(e) => handleInputChange("contactNumber", e.target.value)}
                      className="w-full text-base py-4 border-2 border-civic-grey-200 focus:border-civic-blue-500 rounded-xl font-medium"
                    />
                    <p className="text-sm text-civic-grey-500 mt-2 font-medium">
                      Government authorities will send SMS updates about your issue resolution progress
                    </p>
                  </div>
                </div>
              )}

              {/* Enhanced Summary */}
              <div className="bg-civic-grey-50 rounded-xl p-6 border-2 border-civic-grey-200">
                <h3 className="font-black text-civic-grey-900 mb-4 text-lg">Government Report Summary</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="font-bold">Title:</span> {formData.title}</p>
                  <p><span className="font-bold">Category:</span> {categories.find(c => c.value === formData.category)?.label}</p>
                  <p><span className="font-bold">Location:</span> {formData.location}</p>
                  <p><span className="font-bold">Priority:</span> {formData.priority}</p>
                  <p><span className="font-bold">Photo Evidence:</span> {formData.images.length} uploaded</p>
                  <p><span className="font-bold">Verification:</span> {formData.anonymous ? "Anonymous" : formData.aadharVerified ? "Aadhar Verified" : "Pending"}</p>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Enhanced Navigation Buttons */}
        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="px-8 py-3 border-2 border-civic-grey-300 rounded-xl font-bold"
          >
            Previous Step
          </Button>

          <div className="flex items-center space-x-3">
            {currentStep < 3 ? (
              <Button
                onClick={nextStep}
                disabled={!isStepValid()}
                className="bg-gradient-to-r from-civic-blue-500 to-civic-blue-600 hover:from-civic-blue-600 hover:to-civic-blue-700 text-white px-12 py-4 rounded-xl font-black text-lg"
              >
                Next Step
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={!isStepValid() || isSubmitting}
                className="bg-gradient-to-r from-civic-green-500 to-civic-green-600 hover:from-civic-green-600 hover:to-civic-green-700 text-white px-16 py-4 rounded-xl font-black text-xl shadow-xl"
              >
                {isSubmitting ? (
                  <>
                    <Clock className="w-6 h-6 mr-3 animate-spin" />
                    Submitting to Government...
                  </>
                ) : (
                  <>
                    <Shield className="w-6 h-6 mr-3" />
                    Submit to Government
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
