import React, { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/mediflow/PageHeader";

const SettingsPage: React.FC = () => {
  const [clinicName, setClinicName] = useState("MediFlow Diagnostic Center");
  const [contactEmail, setContactEmail] = useState("admin@mediflow.health");
  const [phone, setPhone] = useState("+1 (555) 800-4200");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Clinic settings saved successfully");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Clinic Settings"
        description="Manage facility profile, diagnostic lab defaults, and notification preferences."
      />

      <Card className="max-w-2xl rounded-xl border-slate-200/80 shadow-xs">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-slate-900">
            Facility Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <Label>Facility Name</Label>
              <Input
                value={clinicName}
                onChange={(e) => setClinicName(e.target.value)}
                className="mt-1"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label>Contact Email</Label>
                <Input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Support Phone</Label>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
            <div className="pt-2">
              <Button
                type="submit"
                className="bg-teal-600 text-white hover:bg-teal-700"
              >
                Save Changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;
