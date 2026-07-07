"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { useParams, useRouter } from "next/navigation";
import { 
  ArrowLeft,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  Image as ImageIcon,
  Calendar,
  User
} from "lucide-react";
import axios from "axios";
import { useToast } from "@/hooks/use-toast";
import { formatDate, formatTime } from "@/lib/utils";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const statusSteps = ["submitted", "verified", "assigned", "in-progress", "resolved"];

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    submitted: "bg-gray-500",
    verified: "bg-blue-500",
    assigned: "bg-purple-500",
    "in-progress": "bg-yellow-500",
    resolved: "bg-green-500",
    rejected: "bg-red-500",
  };
  return colors[status] || colors.submitted;
};

export default function ComplaintDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const [complaint, setComplaint] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchComplaint();
    }
  }, [params.id]);

  const fetchComplaint = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/complaints/${params.id}`);
      setComplaint(response.data.complaint);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load complaint details",
        variant: "destructive",
      });
      router.push("/complaints");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!complaint) {
    return null;
  }

  const currentStepIndex = statusSteps.indexOf(complaint.status);
  const progress = complaint.status === "resolved" 
    ? 100 
    : ((currentStepIndex + 1) / statusSteps.length) * 100;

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
            Back to Complaints
          </Button>

          {/* Header Card */}
          <Card className="glass mb-6">
            <CardHeader>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-mono text-muted-foreground">
                      #{complaint.complaintId}
                    </span>
                    <Badge className={getStatusColor(complaint.status)}>
                      {complaint.status}
                    </Badge>
                    <Badge variant="outline" className="capitalize">
                      {complaint.priority}
                    </Badge>
                  </div>
                  <h1 className="text-3xl font-bold mb-2">{complaint.title}</h1>
                  <p className="text-muted-foreground capitalize">
                    {complaint.category.replace("-", " ")}
                  </p>
                </div>
                {complaint.status === "resolved" && (
                  <CheckCircle className="h-8 w-8 text-green-600" />
                )}
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-semibold">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} />
              </div>
            </CardHeader>
          </Card>

          {/* Description */}
          <Card className="glass mb-6">
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground whitespace-pre-wrap">
                {complaint.description}
              </p>
            </CardContent>
          </Card>

          {/* Details Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Location */}
            {complaint.location?.address && (
              <Card className="glass">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-semibold mb-1">Location</p>
                      <p className="text-sm text-muted-foreground">
                        {complaint.location.address}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Submitted Date */}
            <Card className="glass">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-semibold mb-1">Submitted On</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(complaint.createdAt)} at {formatTime(complaint.createdAt)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Estimated Resolution */}
            {complaint.estimatedResolutionDate && (
              <Card className="glass">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-semibold mb-1">Expected Resolution</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(complaint.estimatedResolutionDate)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Assigned To */}
            {complaint.assignedTo?.department && (
              <Card className="glass">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-semibold mb-1">Assigned To</p>
                      <p className="text-sm text-muted-foreground">
                        {complaint.assignedTo.department}
                      </p>
                      {complaint.assignedTo.officerName && (
                        <p className="text-xs text-muted-foreground">
                          Officer: {complaint.assignedTo.officerName}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Images */}
          {complaint.images && complaint.images.length > 0 && (
            <Card className="glass mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5" />
                  Attached Images
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {complaint.images.map((image: any, index: number) => (
                    <div key={index} className="aspect-square rounded-lg overflow-hidden bg-muted">
                      <img
                        src={image.url}
                        alt={`Complaint image ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Status Timeline */}
          <Card className="glass mb-6">
            <CardHeader>
              <CardTitle>Status Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {complaint.statusHistory?.map((history: any, index: number) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`h-8 w-8 rounded-full ${getStatusColor(history.status)} flex items-center justify-center text-white`}>
                        <CheckCircle className="h-4 w-4" />
                      </div>
                      {index < complaint.statusHistory.length - 1 && (
                        <div className="w-0.5 h-12 bg-border" />
                      )}
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="capitalize">
                          {history.status.replace("-", " ")}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(history.timestamp)} at {formatTime(history.timestamp)}
                        </span>
                      </div>
                      {history.comment && (
                        <p className="text-sm text-muted-foreground mt-2">
                          {history.comment}
                        </p>
                      )}
                      {history.updatedBy && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Updated by: {history.updatedBy}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI Summary */}
          {complaint.aiSummary && (
            <Card className="glass bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950">
              <CardHeader>
                <CardTitle>AI Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{complaint.aiSummary}</p>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}
