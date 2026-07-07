"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Chrome } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface GoogleOAuthButtonProps {
  mode?: "signin" | "signup";
  onSuccess?: (user: any) => void;
}

export default function GoogleOAuthButton({ mode = "signin", onSuccess }: GoogleOAuthButtonProps) {
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    // Load Google Identity Services script
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleGoogleLogin = () => {
    if (typeof window === "undefined" || !window.google) {
      toast({
        title: "Error",
        description: "Google Sign-In is loading, please try again in a moment",
        variant: "destructive",
      });
      return;
    }

    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "1089409561488-p4b3bfm89ajrq3t1mobnkkfrciufqm5o.apps.googleusercontent.com",
      scope: "openid profile email",
      callback: async (response: any) => {
        if (response.access_token) {
          try {
            // Get user info from Google
            const userInfoResponse = await fetch(
              "https://www.googleapis.com/oauth2/v3/userinfo",
              {
                headers: {
                  Authorization: `Bearer ${response.access_token}`,
                },
              }
            );

            const userInfo = await userInfoResponse.json();

            // Send to backend
            const authResponse = await axios.post(`${API_URL}/api/auth/google`, {
              token: response.access_token,
              name: userInfo.name,
              email: userInfo.email,
              photoURL: userInfo.picture,
              googleId: userInfo.sub,
            });

            if (authResponse.data.success) {
              // Store token
              localStorage.setItem("token", authResponse.data.token);
              localStorage.setItem("user", JSON.stringify(authResponse.data.user));

              toast({
                title: "Success!",
                description: `Welcome ${userInfo.name}!`,
              });

              if (onSuccess) {
                onSuccess(authResponse.data.user);
              } else {
                router.push("/dashboard");
              }
            }
          } catch (error: any) {
            console.error("Google auth error:", error);
            toast({
              title: "Authentication Failed",
              description: error.response?.data?.message || "Failed to sign in with Google",
              variant: "destructive",
            });
          }
        }
      },
    });

    client.requestAccessToken();
  };

  return (
    <Button
      type="button"
      variant="outline"
      className="w-full"
      onClick={handleGoogleLogin}
    >
      <Chrome className="mr-2 h-5 w-5" />
      {mode === "signin" ? "Sign in with Google" : "Sign up with Google"}
    </Button>
  );
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (config: any) => any;
        };
      };
    };
  }
}
