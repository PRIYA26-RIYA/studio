'use client';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, Share2 } from "lucide-react";
import { mockResults, type Result } from "@/lib/data";

const gradePoints: { [grade: string]: number } = {
  'A': 10, 'A-': 9, 'B+': 8, 'B': 7, 'C': 6, 'D': 5, 'F': 0
};

function calculateSGPA(results: Result[]): string {
  if (!results || results.length === 0) return "N/A";
  const totalPoints = results.reduce((acc, res) => acc + (gradePoints[res.grade] || 0) * res.credits, 0);
  const totalCredits = results.reduce((acc, res) => acc + res.credits, 0);
  return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "N/A";
}

export default function ResultsPage() {
  const [selectedSemester, setSelectedSemester] = useState('Semester 2');
  const results = mockResults[selectedSemester] || [];
  const sgpa = calculateSGPA(results);
  const cgpa = "8.85"; // Mock CGPA

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Results Portal</h1>
          <p className="text-muted-foreground">View and download your academic performance.</p>
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
           <Button>
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current CGPA</CardTitle>
              <GraduationCapIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{cgpa}</div>
              <p className="text-xs text-muted-foreground">Cumulative Grade Point Average</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Selected SGPA</CardTitle>
              <GraduationCapIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{sgpa}</div>
              <p className="text-xs text-muted-foreground">For {selectedSemester}</p>
            </CardContent>
          </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Detailed Results</CardTitle>
              <CardDescription>Marks and grades for the selected semester.</CardDescription>
            </div>
            <Select onValueChange={setSelectedSemester} defaultValue={selectedSemester}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select Semester" />
              </SelectTrigger>
              <SelectContent>
                {Object.keys(mockResults).map(sem => (
                  <SelectItem key={sem} value={sem}>{sem}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Subject Code</TableHead>
                <TableHead>Subject Name</TableHead>
                <TableHead className="text-center">Credits</TableHead>
                <TableHead className="text-right">Grade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((res) => (
                <TableRow key={res.subjectCode}>
                  <TableCell className="font-medium">{res.subjectCode}</TableCell>
                  <TableCell>{res.subjectName}</TableCell>
                  <TableCell className="text-center">{res.credits}</TableCell>
                  <TableCell className="text-right font-bold">{res.grade}</TableCell>
                </TableRow>
              ))}
            </TableBody>
             <TableFooter>
                <TableRow>
                    <TableCell colSpan={2} className="font-bold text-lg">SGPA</TableCell>
                    <TableCell colSpan={2} className="text-right font-bold text-lg text-primary">{sgpa}</TableCell>
                </TableRow>
             </TableFooter>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function GraduationCapIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.084a1 1 0 0 0 0 1.838l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M22 10v6" />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </svg>
  )
}
