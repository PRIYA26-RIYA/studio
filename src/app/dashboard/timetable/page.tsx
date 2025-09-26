import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Clock, MapPin } from "lucide-react";
import { mockTimetable, type TimetableEntry } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

const daysOfWeek: TimetableEntry['day'][] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export default function TimetablePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Your Timetable</h1>
        <p className="text-muted-foreground">A dynamic schedule of your classes for the week.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {daysOfWeek.map((day) => (
          <div key={day} className="space-y-4">
            <h2 className="text-xl font-semibold text-center pb-2 border-b-2 border-primary">{day}</h2>
            <div className="space-y-4 min-h-[200px]">
              {mockTimetable
                .filter((entry) => entry.day === day)
                .sort((a,b) => a.time.localeCompare(b.time))
                .map((entry) => (
                  <Card key={entry.id} className="bg-card hover:shadow-lg transition-shadow">
                    <CardHeader className="p-4">
                      <CardTitle className="text-base">{entry.course}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 text-sm text-muted-foreground space-y-2">
                       <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{entry.time}</span>
                       </div>
                       <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{entry.location}</span>
                       </div>
                    </CardContent>
                  </Card>
                ))}
                {mockTimetable.filter((entry) => entry.day === day).length === 0 && (
                     <div className="flex items-center justify-center h-full text-muted-foreground pt-10">
                        <p>No classes scheduled.</p>
                     </div>
                )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
