"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/components/auth-provider";
import { useRouter } from "next/navigation";
import { Search, Filter, Clock, MapPin, CheckCircle, AlertCircle, Plus, Map } from "lucide-react";
import Link from "next/link";
import axios from "axios";
import { useToast } from "@/hooks/use-toast";
import { formatDate } from "@/lib/utils";
import ComplaintMap from "@/components/maps/ComplaintMap";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const statusOptions = [
  { value: "all", label: "All Status" },
  { value: "submitted", label: "Submitted" },
  { value: "verified", label: "Verified" },
  { value: "assigned", label: "Assigned" },
  { value: "in-progress", label: "In Progress" },
  { value: "resolved", label: "Resolved" },
  { value: "rejected", label: "Rejected" },
];

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    submitted: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
    verified: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
    assigned: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
    "in-progress": "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
    resolved: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
    rejected: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
  };
  return colors[status] || colors.submitted;
};

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!user) {
      router.push("/login");
    } else {
      fetchComplaints();
    }
  }, [user, status]);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/complaints`, {
        params: { status: status !== "all" ? status : undefined },
      });
      setComplaints(response.data.complaints || []);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load complaints",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredComplaints = complaints.filter((complaint: any) =>
    complaint.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    complaint.complaintId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-blue-950 dark:to-purple-950">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold mb-2">My Complaints</h1>
            <p className="text-muted-foreground">
              Track and manage your civic complaints
            </p>
          </div>
          <Button asChild>
            <Link href="/report-issue">
              <Plus className="mr-2 h-4 w-4" />
              Report Issue
            </Link>
          </Button>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <Card className="glass">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Search by complaint ID or title..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="w-full md:w-[200px]">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    List
                  </Button>
                  <Button
                    variant={viewMode === "map" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("map")}
                  >
                    <Map className="mr-2 h-4 w-4" />
                    Map
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Complaints List or Map */}
        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="glass animate-pulse">
                <CardContent className="p-6">
                  <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-4" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredComplaints.length === 0 ? (
          <Card className="glass">
            <CardContent className="p-12 text-center">
              <AlertCircle className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No complaints found</h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery
                  ? "Try adjusting your search"
                  : "You haven't filed any complaints yet"}
              </p>
              <Button asChild>
                <Link href="/report-issue">Report Your First Issue</Link>
              </Button>
            </CardContent>
          </Card>
        ) : viewMode === "map" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass">
              <CardHeader>
                <CardTitle>Complaints Map View</CardTitle>
              </CardHeader>
              <CardContent>
                <ComplaintMap
                  complaints={filteredComplaints}
                  height="600px"
                  showClustering={true}
                  onComplaintClick={(complaint) => {
                    router.push(`/complaints/${complaint._id}`);
                  }}
                />
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filteredComplaints.map((complaint: any, index) => (
              <motion.div
                key={complaint._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={`/complaints/${complaint._id}`}>
                  <Card className="glass hover:shadow-xl transition-all cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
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
                          <h3 className="text-xl font-semibold mb-2">{complaint.title}</h3>
                          <p className="text-muted-foreground line-clamp-2 mb-3">
                            {complaint.description}
                          </p>
                        </div>
                        {complaint.status === "resolved" && (
                          <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {formatDate(complaint.createdAt)}
                        </span>
                        {complaint.location?.address && (
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {complaint.location.address}
                          </span>
                        )}
                        <span className="capitalize">
                          {complaint.category.replace("-", " ")}
                        </span>
                      </div>

                      {complaint.estimatedResolutionDate && complaint.status !== "resolved" && (
                        <div className="mt-3 pt-3 border-t">
                          <p className="text-sm text-muted-foreground">
                            Expected resolution: {formatDate(complaint.estimatedResolutionDate)}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
