"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Bot, Users, Globe, Shield, Zap, Heart } from "lucide-react";

export default function AboutPage() {
  const features = [
    {
      icon: Bot,
      title: "AI-Powered",
      description: "Advanced AI assistant powered by OpenAI GPT for intelligent responses",
    },
    {
      icon: Users,
      title: "User-Friendly",
      description: "Intuitive interface designed for all age groups and technical abilities",
    },
    {
      icon: Globe,
      title: "Multilingual",
      description: "Support for 11 Indian languages to serve diverse communities",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your data is encrypted and protected with industry-standard security",
    },
    {
      icon: Zap,
      title: "Fast & Efficient",
      description: "Quick response times and streamlined processes for better experience",
    },
    {
      icon: Heart,
      title: "Made for Citizens",
      description: "Built with empathy and understanding of civic challenges",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-blue-950 dark:to-purple-950">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4">About CiviOne</h1>
            <p className="text-xl text-muted-foreground">
              Your intelligent companion for government services and civic engagement
            </p>
          </div>

          {/* Mission */}
          <Card className="glass mb-8">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                CiviOne aims to bridge the gap between citizens and government services by
                leveraging artificial intelligence and modern technology. We believe that
                accessing government services should be simple, transparent, and efficient
                for everyone.
              </p>
            </CardContent>
          </Card>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* What We Offer */}
          <Card className="glass">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-6">What We Offer</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">AI Assistant:</strong> Get instant answers
                  to your questions about government services, schemes, and procedures in natural
                  language.
                </p>
                <p>
                  <strong className="text-foreground">Service Discovery:</strong> Browse and search
                  through 500+ government services with personalized recommendations based on your
                  profile.
                </p>
                <p>
                  <strong className="text-foreground">Complaint Management:</strong> Report civic
                  issues with photos, track their status in real-time, and receive updates until
                  resolution.
                </p>
                <p>
                  <strong className="text-foreground">Document Assistance:</strong> Get clear
                  information about required documents, eligibility criteria, and application
                  processes.
                </p>
                <p>
                  <strong className="text-foreground">Multilingual Support:</strong> Access services
                  in your preferred language from 11 supported Indian languages.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
