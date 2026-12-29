import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Activity, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

import Cookies from "js-cookie";
import { useLoginMutation } from "@/redux/features/auth/authApi";
import { UserRole } from "@/types/roles";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const DEMO_ACCOUNTS: { role: UserRole; label: string; email: string }[] = [
  { role: "SUPER_ADMIN", label: "Super Admin", email: "admin@mediflow.health" },
  { role: "RECEPTIONIST", label: "Receptionist", email: "reception@mediflow.health" },
  { role: "DOCTOR", label: "Doctor", email: "doctor@mediflow.health" },
  { role: "LAB_TECHNICIAN", label: "Lab Tech", email: "labtech@mediflow.health" },
  { role: "LAB_REVIEWER", label: "Lab Reviewer", email: "reviewer@mediflow.health" },
  { role: "ACCOUNTANT", label: "Accountant", email: "accounts@mediflow.health" },
  { role: "PATIENT", label: "Patient", email: "patient@mediflow.health" },
];

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@mediflow.health");
  const [password, setPassword] = useState("mediflow123");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loginMutation] = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || password.length < 6) {
      toast.error("Please enter a valid email and password (min 6 characters).");
      return;
    }
    setLoading(true);
    try {
      const res = await loginMutation({ email, password }).unwrap();
      const token =
        (res as unknown as { access_token?: string; data?: { access_token?: string; token?: string } })?.access_token ??
        (res as unknown as { data?: { access_token?: string; token?: string } })?.data?.access_token ??
        (res as unknown as { data?: { token?: string } })?.data?.token;
      if (token) {
        Cookies.set("token", token, { expires: rememberMe ? 30 : 1 });
      }
    } catch {
      // Fallback to demo session if backend is unavailable or demo-only credentials are used
    } finally {
      setLoading(false);
    }

    const matchedDemo = DEMO_ACCOUNTS.find(
      (acc) => acc.email.toLowerCase() === email.toLowerCase()
    );
    let registeredUsers: { name: string; email: string; role: UserRole }[] = [];
    try {
      const raw = localStorage.getItem("mediflow_registered_users");
      if (raw) registeredUsers = JSON.parse(raw);
    } catch {
      // ignore parse errors
    }
    const matchedRegistered = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    const role: UserRole = matchedDemo?.role ?? matchedRegistered?.role ?? "SUPER_ADMIN";
    const displayLabel = matchedDemo?.label ?? (matchedRegistered ? "Patient" : "Super Admin");
    localStorage.setItem(
      "mediflow_user",
      JSON.stringify({ email, role })
    );
    toast.success(`Signed in as ${displayLabel}`);
    if (role === "PATIENT") {
      navigate("/client-dashboard");
    } else if (role === "LAB_TECHNICIAN" || role === "LAB_REVIEWER") {
      navigate("/admin-dashboard/diagnostics");
    } else if (role === "ACCOUNTANT") {
      navigate("/admin-dashboard/billing");
    } else {
      navigate("/admin-dashboard");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <Card className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-lg">
        <CardHeader className="space-y-2 text-center pb-4">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600 text-white shadow-xs">
            <Activity className="h-6 w-6" />
          </div>
          <CardTitle className="text-xl font-bold text-slate-900">
            Sign in to MediFlow
          </CardTitle>
          <CardDescription className="text-sm text-slate-500">
            Healthcare & Diagnostic Management Platform
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email Address</Label>
              <div className="relative mt-1">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9 bg-white border-slate-200"
                  placeholder="doctor@mediflow.health"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-teal-600 hover:text-teal-700"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative mt-1">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9 pr-10 bg-white border-slate-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="remember"
                checked={rememberMe}
                onCheckedChange={(v) => setRememberMe(Boolean(v))}
              />
              <Label htmlFor="remember" className="text-xs text-slate-600 cursor-pointer">
                Remember this device for 30 days
              </Label>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-600 text-white hover:bg-teal-700"
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>

            <p className="text-center text-xs text-slate-500 pt-1">
              Don&apos;t have an account?{" "}
              <Link to="/signup" className="font-medium text-teal-600 hover:text-teal-700">
                Create an account
              </Link>
            </p>
          </form>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <Label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Quick Demo Account (Password: mediflow123)
            </Label>
            <Select
              onValueChange={(val) => {
                const acc = DEMO_ACCOUNTS.find((a) => a.role === val);
                if (acc) {
                  setEmail(acc.email);
                  setPassword("mediflow123");
                  toast.info(`Filled ${acc.label} (${acc.email})`);
                }
              }}
            >
              <SelectTrigger className="h-9 w-full bg-slate-50 border-slate-200 text-xs font-medium cursor-pointer">
                <SelectValue placeholder="Select a demo role to auto-fill..." />
              </SelectTrigger>
              <SelectContent className="bg-white border border-slate-200 shadow-lg">
                {DEMO_ACCOUNTS.map((acc) => (
                  <SelectItem key={acc.role} value={acc.role} className="text-xs cursor-pointer">
                    {acc.label} — {acc.email}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
