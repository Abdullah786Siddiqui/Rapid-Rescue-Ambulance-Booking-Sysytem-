import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DotsVerticalIcon } from "@radix-ui/react-icons";
import { Badge } from "@/components/ui/badge";

const Status = () => {
  const request = {
    id: 3,
    location: "Lat: 24.867963, Long: 67.024153",
    requestedAt: "2024-09-22 09:32",
    status: "Going to Patient",
  };

  const statusColors = {
    "Going to Patient": "bg-blue-100 text-blue-800",
    "Arrived at Patient": "bg-green-100 text-green-800",
    "En Route to Hospital": "bg-orange-100 text-orange-800",
    "Completed": "bg-gray-100 text-gray-800",
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-white shadow-md p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              🚑 Request #{request.id}
            </h3>
            <p className="text-sm text-gray-500">Requested At: {request.requestedAt}</p>
          </div>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <DotsVerticalIcon className="h-5 w-5 text-gray-600" />
          </Button>
        </div>

        {/* Location */}
        <div className="mt-4">
          <p className="text-sm font-medium text-gray-700">Patient Location</p>
          <div className="mt-1 rounded-md bg-gray-50 p-3 text-sm text-gray-600">
            {request.location}
          </div>
        </div>

        {/* Status + Update */}
        <div className="mt-6 space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">Current Status:</span>
            <Badge
              className={`px-2 py-1 text-xs rounded-md ${statusColors[request.status]}`}
            >
              {request.status}
            </Badge>
          </div>

          <Select defaultValue={request.status}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Update status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Going to Patient">Going to Patient</SelectItem>
              <SelectItem value="Arrived at Patient">Arrived at Patient</SelectItem>
              <SelectItem value="En Route to Hospital">En Route to Hospital</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
            </SelectContent>
          </Select>

          <Button className="w-full bg-blue-600 hover:bg-blue-700">
            Update Status
          </Button>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <div>Showing 1 of 1 entry</div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button
            variant="default"
            size="sm"
            className="bg-blue-600 text-white rounded-full hover:bg-blue-700"
          >
            1
          </Button>
          <Button variant="outline" size="sm" disabled>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Status;
