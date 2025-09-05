import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle , CardContent , CardHeader} from "@/components/ui/card";

import { Link } from "react-router-dom";
import { SquarePlus } from "lucide-react";
import DataTableDemo from "../Driver list/table/data-table";
const Patientlist = () => {
  return (
<>
{/* Add Product bar  */}
 <Card className="p-4 flex flex-row max-sm:flex-col items-center justify-between">
  {/* Left section: Title and description */}
  <div className="flex flex-col space-y-1 max-sm:items-center">
    <CardTitle className="text-base font-semibold max-sm:text-center">Patients</CardTitle>
    <CardDescription className="text-sm text-muted-foreground text-center max-sm:text-center">
      Last Update 28 April 2024 at 8:43 PM
    </CardDescription>
  </div>

   <div className="flex items-center justify-center  max-sm:mt-3">
    <div className="bg-blue-100 text-blue-600 w-12 h-12 flex items-center justify-center rounded-full">
      {/* Example: User Icon */}
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A5 5 0 0112 14a5 5 0 016.879 3.804M15 11a3 3 0 10-6 0 3 3 0 006 0z" />
      </svg>
    </div>
  </div>
</Card>



{/* Products Analytics  */}

<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">

  {/* Total Patients */}
  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        Total Patients
      </CardTitle>
      <Badge className="bg-gray-100 text-gray-600 hover:bg-gray-200 text-xs px-2 -mr-3 py-0.5 rounded-md">
        +12.5%
      </Badge>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold">200</div>
      <p className="text-xs text-muted-foreground mt-1">Overall patient count</p>
    </CardContent>
  </Card>

  {/* Active Patients (recently visited / online) */}
  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        Active Patients
      </CardTitle>
      <Badge className="bg-green-100 text-green-600 hover:bg-green-200 text-xs px-2 -mr-3 py-0.5 rounded-md">
        +4.2%
      </Badge>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold">100</div>
      <p className="text-xs text-muted-foreground mt-1">Recently visited / active</p>
    </CardContent>
  </Card>

  {/* Critical Patients */}
  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        Critical Patients
      </CardTitle>
      <Badge className="bg-red-100 text-red-600 hover:bg-red-200 text-xs px-2 -mr-3 py-0.5 rounded-md">
        +1.8%
      </Badge>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold">50</div>
      <p className="text-xs text-muted-foreground mt-1">Need urgent attention</p>
    </CardContent>
  </Card>

  {/* Stable Patients */}
  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        Stable Patients
      </CardTitle>
      <Badge className="bg-blue-100 text-blue-600 hover:bg-blue-200 text-xs px-2 -mr-3 py-0.5 rounded-md">
        +7.5%
      </Badge>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold">70</div>
      <p className="text-xs text-muted-foreground mt-1">No critical issues</p>
    </CardContent>
  </Card>

</div>



   


{/* Products Table  */}
  
      <DataTableDemo />
 

    
    </>
  );
};

export default Patientlist;
