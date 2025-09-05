import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader, 
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Percent, Plus, Trash, Trash2 } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const AddAmbulance = () => {
  return (
    <>
      {/* Ambulance Publish bar */}
      <Card className="p-4 flex flex-row max-sm:flex-col items-center justify-between">
        <div>
          <CardTitle className="max-sm:text-center">Add New Ambulance</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Last Update 28 April 2024 at 8:43 PM
          </CardDescription>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" className="flex items-center gap-1">
            <Trash size={16} />
          </Button>
          <Button variant="secondary">Save Draft</Button>
          <Button variant="default">Publish</Button>
        </div>
      </Card>

      {/* Main Layout Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Left: Ambulance Form */}
        <div className="col-span-1">
          <Card className="p-4 py-6 h-">
            <CardHeader className="flex flex-row gap-2 items-center justify-between p-0">
              <div>
                <CardTitle>Ambulance Details</CardTitle>
                <CardDescription>Key info to describe and display your ambulance.</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="rounded-lg">
                Status: Draft
              </Button>
            </CardHeader>

            <Tabs defaultValue="general" className="mb-6">
  <TabsContent value="general">
    <form className="space-y-6">
      {/* Ambulance Name */}
      <div>
        <Label htmlFor="ambulanceName">
          Ambulance Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="ambulanceName"
          placeholder="e.g. Ambulance #1"
          className="mt-2"
        />
      </div>

      {/* Ambulance Type & Status */}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <Label htmlFor="ambulanceType">
            Ambulance Type <span className="text-red-500">*</span>
          </Label>
          <Select defaultValue=""  >
            <SelectTrigger className="mt-2 w-full">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="BLS">BLS</SelectItem>
              <SelectItem value="ALS">ALS</SelectItem>
              <SelectItem value="ICU">ICU</SelectItem>
              <SelectItem value="Neonatal">Neonatal</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="status">
            Status <span className="text-red-500">*</span>
          </Label>
          <Select defaultValue=""  >
            <SelectTrigger className="mt-2 w-full">
              <SelectValue placeholder="Choose status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="AVAILABLE">Available</SelectItem>
              <SelectItem value="BUSY">Busy</SelectItem>
              <SelectItem value="MAINTENANCE">Maintenance</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

  

      {/* License & Model */}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <Label htmlFor="licensePlate">License Plate</Label>
          <Input id="licensePlate" placeholder="e.g. ABC 123" className="mt-2" />
        </div>

        <div>
          <Label htmlFor="ambulanceModel">Ambulance Model</Label>
          <Input
            id="ambulanceModel"
            placeholder="e.g. Ford Transit, Mercedes Sprinter"
            className="mt-2"
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          rows={6}
          placeholder="Write a short description highlighting key features and equipment"
          className="mt-3 min-h-[150px]"
        />
      </div>
    </form>
  </TabsContent>
</Tabs>

          </Card>
        </div>
        

        {/* Right: Image Upload */}
        <div className="col-span-1 space-y-6">
    <Card className="rounded-xl">
  <CardContent >


    <div className="mt-3 w-full h-64 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 hover:border-blue-500 transition-all duration-300 cursor-pointer bg-gradient-to-b from-white via-gray-50 to-gray-100 relative overflow-hidden group">
      
      {/* Glow effect */}
      <div className="absolute inset-0 bg-blue-100 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-xl pointer-events-none"></div>
      
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-12 w-12 text-gray-400 mb-3 transform group-hover:scale-110 transition-transform duration-300"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12v6M9 15l3-3 3 3M12 3v6" />
      </svg>
      
      <span className="text-gray-500 text-center font-medium transition-colors duration-300 group-hover:text-blue-500">
        Click or drag image here to upload
      </span>
      
      <div className="absolute bottom-2 text-xs text-gray-400">
        Supported formats: JPG, PNG
      </div>
    </div>

    <Button variant="outline" className="mt-5 w-full hover:bg-blue-50 hover:text-blue-600 transition-colors duration-300">
      Upload Image
    </Button>
     {/* Hidden file input */}
        <input
          type="file"
          accept="image/*"
          
          
          className="hidden"
        />
  </CardContent>
</Card>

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
              <CardTitle className="text-base">Related Vehicles</CardTitle>
              <Button size="sm" variant="outline" className="h-8">
                View
              </Button>
            </div>
            <CardContent className="space-y-2 p-0">
              {/* Related Vehicle Item */}
              {[
                { id: 1, name: "Toyota Corolla", license: "ABC-123" },
                { id: 2, name: "Honda Civic", license: "XYZ-456" },
                { id: 3, name: "Suzuki Cultus", license: "DEF-789" },
              ].map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border rounded-lg p-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-10 w-10 bg-muted flex items-center justify-center rounded">
                      🚗
                    </span>
                    <div>
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        License: {item.license}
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

export default AddAmbulance;
