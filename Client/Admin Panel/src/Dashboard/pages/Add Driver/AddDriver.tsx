import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Plus, Trash, Trash2 } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const AddDriver = () => {
  return (
    <>
      {/* Driver Header */}
      <Card className="p-4 flex flex-row max-sm:flex-col items-center justify-between">
        <div>
          <CardTitle className="max-sm:text-center">Add New Driver</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Register a new driver and their vehicle details.
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" className="cursor-pointer">
            Save Draft
          </Button>
          <Button variant="default" className="cursor-pointer">
            Register Driver
          </Button>
        </div>
      </Card>

      {/* Driver Layout Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Main Content - Driver Details Form */}

        <div className="col-span-1">
          <Card className="p-4 py-6 h-full">
            <CardHeader className="flex flex-row gap-2 items-center justify-between p-0">
              <div>
                <CardTitle>Driver Details</CardTitle>
                <CardDescription>
                  Manage the driver's account and personal information.
                </CardDescription>
              </div>
              <div>
                <Button variant="outline" size="sm" className="rounded-lg">
                  Status: Pending
                </Button>
              </div>
            </CardHeader>

            <Tabs defaultValue="account" className="mb-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="account">Driver Account</TabsTrigger>
                <TabsTrigger value="details">Driver Details</TabsTrigger>
              </TabsList>

              {/* Driver Account Tab Content */}
              <TabsContent value="account">
                <form className="space-y-6">
                  {/* Name */}
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="e.g. Ali Khan"
                      className="mt-2"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="e.g. ali.khan@example.com"
                      className="mt-2"
                    />
                  </div>

                  {/* Password */}
                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter password"
                      className="mt-2"
                    />
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <Label htmlFor="confirm-password">Confirm Password</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      placeholder="Confirm password"
                      className="mt-2"
                    />
                  </div>
                </form>
              </TabsContent>

            <TabsContent value="details">
  <form className="space-y-6">
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
      {/* Phone Number */}
      <div>
        <Label htmlFor="phone">Phone Number</Label>
        <Input
          id="phone"
          placeholder="e.g. +92 3XX XXXXXXX"
          className="mt-2"
        />
      </div>

      {/* Date of Birth */}
      <div>
        <Label htmlFor="dob">Date of Birth</Label>
        <Input id="dob" type="date" className="mt-2" />
      </div>

      {/* Hire Date */}
      <div>
        <Label htmlFor="hire-date">Hire Date</Label>
        <Input id="hire-date" type="date" className="mt-2" />
      </div>

  {/* Vehicle Dropdown */}
<div>
  <Label htmlFor="vehicle">Assign Vehicle (Ambulance)</Label>
  <Select>
    <SelectTrigger className="mt-2 w-full">
      <SelectValue placeholder="Select Ambulance" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="1">BLS - ABC123</SelectItem>
      <SelectItem value="2">ALS - XYZ456</SelectItem>
      <SelectItem value="3">ICU - LMN789</SelectItem>
    </SelectContent>
  </Select>
</div>

    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
      {/* License Number */}
      <div>
        <Label htmlFor="license-number">License Number</Label>
        <Input
          id="license-number"
          placeholder="e.g. XXXXXXXXXX"
          className="mt-2"
        />
      </div>

      {/* License Expiry */}
      <div>
        <Label htmlFor="license-expiry">License Expiry</Label>
        <Input id="license-expiry" type="date" className="mt-2" />
      </div>
    </div>

    {/* Address */}
    <div>
      <Label htmlFor="address">Address</Label>
      <Textarea
        id="address"
        rows={3}
        placeholder="Enter full address"
        className="mt-2"
      />
    </div>
  </form>
</TabsContent>

            </Tabs>
          </Card>
        </div>

        {/* Right Sidebar - Documents & Related Vehicles */}
        <div className="col-span-1 space-y-6">
          {/* Documents Section */}
          <Card>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
              <CardDescription>
                Upload required documents (License, Vehicle Registration, etc.).
              </CardDescription>
            </CardHeader>
          <CardContent className="space-y-4">
  {/* Driver's License */}
  <div className="flex items-center justify-between p-3 border rounded-lg">
    <div className="flex items-center gap-3">
      <span className="h-10 w-10 bg-muted flex items-center justify-center rounded">
        📄
      </span>
      <div>
        <p className="text-sm font-medium">Driver's License</p>
        <p className="text-xs text-muted-foreground">Required</p>
      </div>
    </div>
    <Button size="icon" variant="outline">
      <Plus className="h-4 w-4" />
    </Button>
  </div>

  {/* CNIC */}
  <div className="flex items-center justify-between p-3 border rounded-lg">
    <div className="flex items-center gap-3">
      <span className="h-10 w-10 bg-muted flex items-center justify-center rounded">
        🆔
      </span>
      <div>
        <p className="text-sm font-medium">CNIC</p>
        <p className="text-xs text-muted-foreground">Required</p>
      </div>
    </div>
    <Button size="icon" variant="outline">
      <Plus className="h-4 w-4" />
    </Button>
  </div>
</CardContent>

          </Card>

        <Card className="p-3">
  <div className="flex items-center justify-between p-0">
    <CardTitle className="text-base">Related Drivers</CardTitle>
    <Button size="sm" variant="outline" className="h-8">
      View
    </Button>
  </div>
  <CardContent className="space-y-2 p-0">
    {/* Related Driver Item */}
    {[
      { id: 1, name: "Ali Khan", license: "DL-12345" },
      { id: 2, name: "Sara Ahmed", license: "DL-67890" },
      { id: 3, name: "Hamza Rafiq", license: "DL-54321" },
    ].map((driver) => (
      <div
        key={driver.id}
        className="flex items-center justify-between border rounded-lg p-2"
      >
        <div className="flex items-center gap-3">
          <span className="h-10 w-10 bg-muted flex items-center justify-center rounded">
            👤
          </span>
          <div>
            <p className="text-sm font-medium">{driver.name}</p>
            <p className="text-sm text-muted-foreground">
              License: {driver.license}
            </p>
          </div>
        </div>
        <Button size="icon" variant="ghost">
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    ))}
  </CardContent>
</Card>

        </div>
      </div>
    </>
  );
};

export default AddDriver;
