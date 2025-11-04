import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { CheckCircle2, QrCode, Copy, Check } from "lucide-react";
import paymentQR from "figma:asset/70b49731a06df6227fbd74635105c0dffe7a2a47.png";

interface RSVPModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RSVPModal({ open, onOpenChange }: RSVPModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    organization: "",
    email: "",
    phone: "",
    attending: "",
    passType: "earlybird",
    dietary: "",
    couponCode: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Early bird deadline: December 15, 2025
  const earlyBirdDeadline = new Date('2025-12-15T23:59:59');
  const currentDate = new Date();
  const isEarlyBirdActive = currentDate < earlyBirdDeadline;

  // Calculate price based on pass type and timing
  const calculatePrice = () => {
    if (formData.passType === "vip") {
      return { amount: 7999, display: "₹7,999" };
    } else if (formData.passType === "earlybird" && isEarlyBirdActive) {
      return { amount: 2999, display: "₹2,999" };
    } else {
      return { amount: 4999, display: "₹4,999" };
    }
  };

  const currentPrice = calculatePrice();
  const upiId = "nitheshthangavel07@okicici";

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.attending) newErrors.attending = "Please select your attendance";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Show payment screen
      setShowPayment(true);
    }
  };

  const handlePaymentComplete = () => {
    // Simulate payment completion
    console.log("Payment completed:", formData, currentPrice);
    setShowPayment(false);
    setIsSubmitted(true);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        title: "",
        organization: "",
        email: "",
        phone: "",
        attending: "",
        passType: "earlybird",
        dietary: "",
        couponCode: "",
        message: "",
      });
      onOpenChange(false);
    }, 3000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <Dialog open={open} onOpenChange={(open) => {
      if (!open) {
        setShowPayment(false);
      }
      onOpenChange(open);
    }}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        {showPayment ? (
          <>
            <DialogHeader>
              <DialogTitle style={{ fontFamily: 'var(--font-heading)', color: 'var(--navy)' }}>
                Complete Your Payment
              </DialogTitle>
              <DialogDescription>
                Scan the QR code below to complete your registration payment
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-6">
              {/* Payment Amount */}
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">Amount to Pay</p>
                <div className="text-4xl mb-2" style={{ fontFamily: 'var(--font-heading)', color: 'var(--navy)', fontWeight: '800' }}>
                  {currentPrice.display}
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ 
                  backgroundColor: formData.passType === "vip" ? 'rgba(47, 160, 68, 0.1)' : 'rgba(6, 42, 82, 0.1)',
                  border: `1px solid ${formData.passType === "vip" ? 'var(--green)' : 'var(--navy)'}`
                }}>
                  <span className="text-sm" style={{ 
                    color: formData.passType === "vip" ? 'var(--green)' : 'var(--navy)',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: '600'
                  }}>
                    {formData.passType === "vip" ? "VIP Pass" : 
                     formData.passType === "earlybird" && isEarlyBirdActive ? "Early Bird" : "Standard Pass"}
                  </span>
                </div>
              </div>

              {/* QR Code */}
              <div className="flex flex-col items-center">
                <div className="bg-white p-4 rounded-2xl shadow-lg mb-4">
                  <img 
                    src={paymentQR} 
                    alt="Payment QR Code" 
                    className="w-64 h-64 object-contain"
                  />
                </div>
                
                {/* UPI ID */}
                <div className="w-full max-w-md">
                  <Label className="text-sm text-gray-600 mb-2">UPI ID</Label>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-gray-50 border border-gray-200">
                    <QrCode className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    <span className="flex-1 text-sm" style={{ fontFamily: 'var(--font-heading)' }}>
                      {upiId}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(upiId)}
                      className="h-8 px-3"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Payment Instructions */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <strong>Payment Instructions:</strong>
                </p>
                <ol className="text-sm text-gray-600 mt-2 space-y-1 list-decimal list-inside">
                  <li>Open any UPI app (Google Pay, PhonePe, Paytm, etc.)</li>
                  <li>Scan the QR code or use the UPI ID</li>
                  <li>Enter the amount: <strong>{currentPrice.display}</strong></li>
                  <li>Complete the payment</li>
                  <li>Click "I've Completed Payment" below</li>
                </ol>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowPayment(false)}
                  className="flex-1"
                >
                  Back to Form
                </Button>
                <Button
                  type="button"
                  onClick={handlePaymentComplete}
                  className="flex-1 hover:opacity-90"
                  style={{ 
                    backgroundColor: 'var(--green)',
                    color: 'white'
                  }}
                >
                  I've Completed Payment
                </Button>
              </div>
            </div>
          </>
        ) : !isSubmitted ? (
          <>
            <DialogHeader>
              <DialogTitle style={{ fontFamily: 'var(--font-heading)', color: 'var(--navy)' }}>
                Register for FinX Conclave & Awards 2026
              </DialogTitle>
              <DialogDescription>
                Secure your spot at the Bank – NBFC – Channel Partners Conclave & Awards 2026 on January 07, 2026 in Coimbatore.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-5 mt-4">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Full Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Enter your full name"
                  className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Title / Designation</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleChange("title", e.target.value)}
                  placeholder="e.g., CEO, Managing Director"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="organization">Organization</Label>
                <Input
                  id="organization"
                  value={formData.organization}
                  onChange={(e) => handleChange("organization", e.target.value)}
                  placeholder="Your company/organization name"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="your.email@example.com"
                    className={errors.email ? "border-red-500" : ""}
                  />
                  {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">
                    Phone <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="+91 98765 43210"
                    className={errors.phone ? "border-red-500" : ""}
                  />
                  {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="attending">
                  Will you attend? <span className="text-red-500">*</span>
                </Label>
                <Select value={formData.attending} onValueChange={(value) => handleChange("attending", value)}>
                  <SelectTrigger className={errors.attending ? "border-red-500" : ""}>
                    <SelectValue placeholder="Select your response" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes, I will attend</SelectItem>
                    <SelectItem value="no">Unable to attend</SelectItem>
                    <SelectItem value="tentative">Tentative</SelectItem>
                  </SelectContent>
                </Select>
                {errors.attending && <p className="text-sm text-red-500">{errors.attending}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="passType">
                  Pass Type <span className="text-red-500">*</span>
                </Label>
                <Select value={formData.passType} onValueChange={(value) => handleChange("passType", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select pass type" />
                  </SelectTrigger>
                  <SelectContent>
                    {isEarlyBirdActive && (
                      <SelectItem value="earlybird">
                        <div className="flex items-center justify-between w-full">
                          <span>Early Bird - ₹2,999</span>
                          <span className="text-xs text-green-600 ml-2">(Save 40%)</span>
                        </div>
                      </SelectItem>
                    )}
                    <SelectItem value="standard">
                      Standard Pass - ₹4,999
                    </SelectItem>
                    <SelectItem value="vip">
                      <div className="flex items-center justify-between w-full">
                        <span>VIP Pass - ₹7,999</span>
                        <span className="text-xs text-purple-600 ml-2">(Premium)</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                {!isEarlyBirdActive && formData.passType === "earlybird" && (
                  <p className="text-sm text-amber-600">
                    Early bird period ended. Standard pricing will apply.
                  </p>
                )}
                <div className="mt-2 p-3 rounded-lg bg-gray-50 border border-gray-200">
                  <p className="text-sm">
                    <strong>Your Price: </strong>
                    <span style={{ color: 'var(--green)', fontFamily: 'var(--font-heading)', fontWeight: '700' }}>
                      {currentPrice.display}
                    </span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dietary">Dietary Requirements (optional)</Label>
                  <Input
                    id="dietary"
                    value={formData.dietary}
                    onChange={(e) => handleChange("dietary", e.target.value)}
                    placeholder="e.g., Vegetarian, Vegan"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="couponCode">Coupon Code (optional)</Label>
                  <Input
                    id="couponCode"
                    value={formData.couponCode}
                    onChange={(e) => handleChange("couponCode", e.target.value.toUpperCase())}
                    placeholder="Enter code"
                    style={{ textTransform: 'uppercase' }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Additional Message (optional)</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Any special requirements or message for the organizers"
                  rows={4}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 hover:opacity-90"
                  style={{ 
                    backgroundColor: 'var(--navy)',
                    color: 'white'
                  }}
                >
                  Proceed to Payment
                </Button>
              </div>
            </form>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle style={{ fontFamily: 'var(--font-heading)', color: 'var(--navy)' }}>
                Registration Successful!
              </DialogTitle>
              <DialogDescription>
                Thank you for registering! We look forward to hosting you at the FinX Conclave & Awards 2026. You will receive confirmation details via email.
              </DialogDescription>
            </DialogHeader>
            <div className="py-12 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--green)' }}>
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </div>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
