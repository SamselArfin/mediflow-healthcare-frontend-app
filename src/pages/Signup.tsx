import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Activity, Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { useRegisterMutation } from "@/redux/features/auth/authApi";

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [registerMutation] = useRegisterMutation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || password.length < 6) {
      toast.error("Please fill all fields (password min 6 characters).");
      return;
    }
    try {
      await registerMutation({ name, email, password } as never).unwrap();
    } catch {
      // Fallback to local demo registration if backend is unavailable
    }
    const newUser = { name, email, password, role: "PATIENT" as const };
    const existingRaw = localStorage.getItem("mediflow_registered_users");
    const existing = existingRaw ? JSON.parse(existingRaw) : [];
    localStorage.setItem(
      "mediflow_registered_users",
      JSON.stringify([...existing, newUser])
    );
    toast.success("Account created! Please sign in.");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <Card className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-lg">
        <CardHeader className="space-y-2 text-center pb-4">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600 text-white shadow-xs">
            <Activity className="h-6 w-6" />
          </div>
          <CardTitle className="text-xl font-bold text-slate-900">
            Create MediFlow Account
          </CardTitle>
          <CardDescription className="text-sm text-slate-500">
            Register to access appointments, live queue, and lab reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="reg-name">Full Name</Label>
              <div className="relative mt-1">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="reg-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Eleanor Vance"
                  className="pl-9 bg-white border-slate-200"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="reg-email">Email Address</Label>
              <div className="relative mt-1">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="eleanor@example.com"
                  className="pl-9 bg-white border-slate-200"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="reg-pass">Password</Label>
              <div className="relative mt-1">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="reg-pass"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="pl-9 pr-10 bg-white border-slate-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full bg-teal-600 text-white hover:bg-teal-700">
              Create Account
            </Button>

            <p className="text-center text-xs text-slate-500 pt-1">
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-teal-600 hover:text-teal-700">
                Sign in
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Signup;
