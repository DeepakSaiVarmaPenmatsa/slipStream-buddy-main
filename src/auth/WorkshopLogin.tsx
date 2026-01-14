import React, { useState } from "react";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
} from "firebase/auth";
import { auth } from "./firebase"; // ✅ make sure this points to your firebase.ts file

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

// Tell TypeScript that window can have recaptchaVerifier
declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
  }
}

interface WorkshopLoginProps {
  onSuccess?: () => void;
}

const WorkshopLogin: React.FC<WorkshopLoginProps> = ({ onSuccess }) => {
  const { toast } = useToast();

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] =
    useState<ConfirmationResult | null>(null);
  const [loading, setLoading] = useState(false);

  // Setup invisible Recaptcha
  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
        size: "invisible",
      });
    }
    return window.recaptchaVerifier;
  };

  // Send OTP
  const sendOtp = async () => {
    if (phone.length !== 10) {
      toast({
        title: "Invalid Phone Number",
        description: "Enter a valid 10-digit mobile number",
        variant: "destructive",
      });
      return;
    }

    try {
      setLoading(true);
      const appVerifier = setupRecaptcha();

      const result = await signInWithPhoneNumber(auth, `+91${phone}`, appVerifier);

      setConfirmation(result);

      toast({
        title: "OTP Sent",
        description: "OTP has been sent to your mobile number",
      });
    } catch (error) {
      toast({
        title: "OTP Failed",
        description: "Unable to send OTP. Try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const verifyOtp = async () => {
    if (!confirmation || otp.length !== 6) {
      toast({
        title: "Invalid OTP",
        description: "Enter the 6-digit OTP",
        variant: "destructive",
      });
      return;
    }

    try {
      setLoading(true);
      await confirmation.confirm(otp);

      toast({
        title: "Login Successful",
        description: "Workshop verified successfully",
      });

      onSuccess?.();
    } catch (error) {
      toast({
        title: "OTP Verification Failed",
        description: "Incorrect OTP. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Workshop Login</CardTitle>
          <p className="text-sm text-muted-foreground">
            Login using your mobile number
          </p>
        </CardHeader>

        <CardContent className="space-y-4">
          {!confirmation ? (
            <>
              <Input
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                maxLength={10}
              />
              <Button onClick={sendOtp} disabled={loading} className="w-full">
                {loading ? "Sending OTP..." : "Send OTP"}
              </Button>
            </>
          ) : (
            <>
              <Input
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                maxLength={6}
              />
              <Button onClick={verifyOtp} disabled={loading} className="w-full">
                {loading ? "Verifying..." : "Verify & Login"}
              </Button>
            </>
          )}

          {/* Invisible Recaptcha */}
          <div id="recaptcha-container"></div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WorkshopLogin;
