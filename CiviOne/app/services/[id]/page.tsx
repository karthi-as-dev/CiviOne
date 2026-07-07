"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useParams, useRouter } from "next/navigation";
import { 
  FileText, 
  ExternalLink, 
  Bookmark, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Bot,
  Share2,
  ArrowLeft
} from "lucide-react";
import axios from "axios";
import { useToast } from "@/hooks/use-toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function ServiceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const [service, setService] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetchService();
    }
  }, [params.id]);

  const fetchService = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/services/${params.id}`);
      setService(response.data.service);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load service details",
        variant: "destructive",
      });
      router.push("/services");
    } finally {
      setLoading(false);
    }
  };

  const handleBookmark = async () => {
    try {
      await axios.post(`${API_URL}/api/services/${params.id}/bookmark`);
      setBookmarked(!bookmarked);
      toast({
        title: "Success",
        description: bookmarked ? "Bookmark removed" : "Service bookmarked",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to bookmark service",
        variant: "destructive",
      });
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: service?.title,
        text: service?.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "Service link copied to clipboard",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!service) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-blue-950 dark:to-purple-950">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Services
          </Button>

          {/* Header Card */}
          <Card className="glass mb-6">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <Badge variant="secondary" className="mb-3 capitalize">
                    {service.category.replace("-", " ")}
                  </Badge>
                  <h1 className="text-3xl font-bold mb-2">{service.title}</h1>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Button onClick={handleBookmark} variant="outline">
                  <Bookmark className={`h-4 w-4 mr-2 ${bookmarked ? "fill-current" : ""}`} />
                  {bookmarked ? "Bookmarked" : "Bookmark"}
                </Button>
                <Button onClick={handleShare} variant="outline">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button asChild>
                  <a href={service.officialLink} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Apply Now
                  </a>
                </Button>
              </div>
            </CardHeader>
          </Card>

          {/* Quick Info */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <Card className="glass">
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm text-muted-foreground mb-1">Processing Time</p>
                <p className="font-semibold">{service.processingTime}</p>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardContent className="p-6 text-center">
                <FileText className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm text-muted-foreground mb-1">Documents</p>
                <p className="font-semibold">{service.requiredDocuments?.length || 0} Required</p>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm text-muted-foreground mb-1">Fees</p>
                <p className="font-semibold">{service.fees || "Free"}</p>
              </CardContent>
            </Card>
          </div>

          {/* Eligibility */}
          <Card className="glass mb-6">
            <CardHeader>
              <CardTitle>Eligibility Criteria</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{service.eligibility}</p>
            </CardContent>
          </Card>

          {/* Required Documents */}
          <Card className="glass mb-6">
            <CardHeader>
              <CardTitle>Required Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {service.requiredDocuments?.map((doc: string, index: number) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Application Steps */}
          {service.applicationSteps && service.applicationSteps.length > 0 && (
            <Card className="glass mb-6">
              <CardHeader>
                <CardTitle>How to Apply</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {service.applicationSteps.map((step: any, index: number) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                        {step.step || index + 1}
                      </div>
                      <div className="flex-1 pt-1">
                        <p>{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Benefits */}
          {service.benefits && service.benefits.length > 0 && (
            <Card className="glass mb-6">
              <CardHeader>
                <CardTitle>Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.benefits.map((benefit: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Department Info */}
          <Card className="glass mb-6">
            <CardHeader>
              <CardTitle>Department Information</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-semibold mb-2">{service.department}</p>
              <Button asChild variant="outline">
                <a href={service.officialLink} target="_blank" rel="noopener noreferrer">
                  Visit Official Website
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* AI Assistant Card */}
          <Card className="glass bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Bot className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Need Help?</h3>
                  <p className="text-sm text-muted-foreground">
                    Ask our AI assistant about this service
                  </p>
                </div>
                <Button asChild>
                  <a href="/ai-assistant">Ask AI</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
