import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle , CardContent , CardHeader} from "@/components/ui/card";

import { Link } from "react-router-dom";

import {  SquarePlus } from "lucide-react";
import DataTableDemo from "../Driver list/table/data-table";
const Ambulancelist = () => {
  return (
<>
{/* Add Product bar  */}
   <Card className="p-4 flex flex-row max-sm:flex-col items-center justify-between">
  {/* Left section: Title and description */}
  <div>
    <div className="p-0">
      <CardTitle className="max-sm:text-center">Ambulances</CardTitle>
      <CardDescription className="text-sm text-muted-foreground">
        Last Update 28 April 2024 at 8:43 PM
      </CardDescription>
    </div>
  </div>

  {/* Right section: Actions */}
  <div className="flex items-center gap-2">
    <Button asChild>
      <Link to={"addDriver"}>
        <SquarePlus className="mr-1 h-4 w-4" /> Add Ambulance
      </Link>
    </Button>
  </div>
</Card>


{/* Products Analytics  */}

<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
  {/* Total Ambulances */}
  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        Total Ambulances
      </CardTitle>
      <Badge className="bg-gray-100 text-gray-600 hover:bg-gray-200 text-xs px-2 -mr-3 py-0.5 rounded-md">
        +10.2%
      </Badge>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold">120</div>
      <p className="text-xs text-muted-foreground mt-1">Overall fleet size</p>
    </CardContent>
  </Card>

  {/* Available Ambulances */}
  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        Available
      </CardTitle>
      <Badge className="bg-green-100 text-green-600 hover:bg-green-200 text-xs px-2 -mr-3 py-0.5 rounded-md">
        +4.3%
      </Badge>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold">85</div>
      <p className="text-xs text-muted-foreground mt-1">Ready for duty</p>
    </CardContent>
  </Card>

  {/* Busy Ambulances */}
  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        Busy
      </CardTitle>
      <Badge className="bg-blue-100 text-blue-600 hover:bg-blue-200 text-xs px-2 -mr-3 py-0.5 rounded-md">
        +2.7%
      </Badge>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold">25</div>
      <p className="text-xs text-muted-foreground mt-1">Currently transporting patients</p>
    </CardContent>
  </Card>

  {/* Maintenance */}
  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        Maintenance
      </CardTitle>
      <Badge className="bg-red-100 text-red-600 hover:bg-red-200 text-xs px-2 -mr-3 py-0.5 rounded-md">
        -1.8%
      </Badge>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold">10</div>
      <p className="text-xs text-muted-foreground mt-1">Under repair or inspection</p>
    </CardContent>
  </Card>
</div>

   


{/* Products Table  */}
  
      <DataTableDemo />
 

    
    </>
  );
};

export default Ambulancelist;
