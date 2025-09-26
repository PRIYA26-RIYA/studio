import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Download, Book } from "lucide-react";
import { mockSyllabi } from "@/lib/data";

export default function SyllabusPage() {
  const syllabiByDept: { [dept: string]: typeof mockSyllabi } = mockSyllabi.reduce((acc, syllabus) => {
    (acc[syllabus.department] = acc[syllabus.department] || []).push(syllabus);
    return acc;
  }, {} as { [dept: string]: typeof mockSyllabi });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Syllabus Access</h1>
        <p className="text-muted-foreground">Browse and download syllabi for your courses.</p>
      </div>

      <Accordion type="single" collapsible className="w-full" defaultValue={Object.keys(syllabiByDept)[0]}>
        {Object.entries(syllabiByDept).map(([dept, syllabi]) => (
          <AccordionItem key={dept} value={dept}>
            <AccordionTrigger className="text-lg font-medium">{dept}</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {syllabi.map((syllabus) => (
                  <div
                    key={syllabus.courseCode}
                    className="flex items-center justify-between rounded-md border p-4"
                  >
                    <div className="flex items-center gap-4">
                      <Book className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-semibold">{syllabus.courseName}</p>
                        <p className="text-sm text-muted-foreground">{syllabus.courseCode}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <a href={syllabus.url} download>
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </a>
                    </Button>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
