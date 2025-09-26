"use client";

import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PlusCircle, Trash2 } from "lucide-react";

type FormValues = {
  courses: {
    name: string;
    credits: number;
    grade: string;
  }[];
};

const gradePoints: { [grade: string]: number } = {
  'A': 10, 'A-': 9, 'B+': 8, 'B': 7, 'C': 6, 'D': 5, 'F': 0
};

export default function GpaCalculator() {
  const [gpa, setGpa] = useState<string | null>(null);

  const { register, control, handleSubmit, watch } = useForm<FormValues>({
    defaultValues: {
      courses: [{ name: "", credits: 3, grade: "A" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "courses",
  });

  const onSubmit = (data: FormValues) => {
    const totalPoints = data.courses.reduce((acc, course) => {
      return acc + (gradePoints[course.grade] || 0) * Number(course.credits);
    }, 0);
    const totalCredits = data.courses.reduce((acc, course) => {
      return acc + Number(course.credits);
    }, 0);
    const calculatedGpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
    setGpa(calculatedGpa);
  };
  
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>GPA Calculator</CardTitle>
          <CardDescription>
            Add your courses, credits, and expected grades to calculate your GPA.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course Name (Optional)</TableHead>
                  <TableHead>Credits</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fields.map((field, index) => (
                  <TableRow key={field.id}>
                    <TableCell>
                      <Input
                        placeholder={`Course ${index + 1}`}
                        {...register(`courses.${index}.name`)}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        min="0"
                        {...register(`courses.${index}.credits`, { valueAsNumber: true })}
                      />
                    </TableCell>
                    <TableCell>
                      <Select
                        defaultValue={field.grade}
                        onValueChange={(value) => {
                            const currentValues = watch();
                            currentValues.courses[index].grade = value;
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Grade" />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.keys(gradePoints).map(grade => (
                            <SelectItem key={grade} value={grade}>{grade}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => remove(index)} disabled={fields.length <= 1}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="mt-4 flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => append({ name: "", credits: 3, grade: "A" })}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Course
                </Button>
                <Button type="submit">Calculate GPA</Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <Card className="h-fit">
          <CardHeader>
              <CardTitle>Your Calculated GPA</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
                <div className="text-6xl font-bold text-primary">
                    {gpa ?? "-.--"}
                </div>
          </CardContent>
          <CardFooter>
              <p className="text-xs text-muted-foreground text-center w-full">
                This is an estimate based on the values you provided.
              </p>
          </CardFooter>
      </Card>
    </div>
  );
}
