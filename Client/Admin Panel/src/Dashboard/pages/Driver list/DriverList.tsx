import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle , CardContent , CardHeader} from "@/components/ui/card";

import { Link } from "react-router-dom";
import DataTableDemo from "./table/data-table";
import { SquarePlus } from "lucide-react";
const DriverList = () => {
  return (
<>
{/* Add Product bar  */}
   <Card className="p-4 flex flex-row max-sm:flex-col items-center justify-between">
  {/* Left section: Title and description */}
  <div>
    <div className="p-0">
      <CardTitle className="max-sm:text-center">Drivers</CardTitle>
      <CardDescription className="text-sm text-muted-foreground">
        Last Update 28 April 2024 at 8:43 PM
      </CardDescription>
    </div>
  </div>

  {/* Right section: Actions */}
  <div className="flex items-center gap-2">
    <Button asChild>
      <Link to={"addDriver"}>
        <SquarePlus className="mr-1 h-4 w-4" /> Add Driver
      </Link>
    </Button>
  </div>
</Card>


{/* Products Analytics  */}

<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        Total Drivers
      </CardTitle>
      <Badge className="bg-gray-100 text-gray-600 hover:bg-gray-200 text-xs px-2 -mr-3 py-0.5 rounded-md">
        +15.3%
      </Badge>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold">850</div>
      <p className="text-xs text-muted-foreground mt-1">Overall driver count</p>
    </CardContent>
  </Card>

  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        Active Drivers
      </CardTitle>
      <Badge className="bg-green-100 text-green-600 hover:bg-green-200 text-xs px-2 -mr-3 py-0.5 rounded-md">
        +5.0%
      </Badge>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold">620</div>
      <p className="text-xs text-muted-foreground mt-1">Currently online and available</p>
    </CardContent>
  </Card>

  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        On-Duty Drivers
      </CardTitle>
      <Badge className="bg-blue-100 text-blue-600 hover:bg-blue-200 text-xs px-2 -mr-3 py-0.5 rounded-md">
        +3.1%
      </Badge>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold">410</div>
      <p className="text-xs text-muted-foreground mt-1">Currently on a trip</p>
    </CardContent>
  </Card>

  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        Inactive Drivers
      </CardTitle>
      <Badge className="bg-red-100 text-red-600 hover:bg-red-200 text-xs px-2 -mr-3 py-0.5 rounded-md">
        -3.5%
      </Badge>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold">230</div>
      <p className="text-xs text-muted-foreground mt-1">Offline or unavailable</p>
    </CardContent>
  </Card>
</div>

   


{/* Products Table  */}
  
      <DataTableDemo />
 

    
    </>
  );
};

export default DriverList;
