export type Document = {
  id: string;
  title: string;
  course: string;
  type: 'Notes' | 'Question Paper' | 'Study Guide';
  uploader: string;
  date: string;
};

export const mockDocuments: Document[] = [
  { id: '1', title: 'Introduction to Algorithms Mid-term Paper 2023', course: 'CS101', type: 'Question Paper', uploader: 'John Doe', date: '2023-10-15' },
  { id: '2', title: 'Data Structures - Lecture 5 Notes', course: 'CS202', type: 'Notes', uploader: 'Jane Smith', date: '2023-10-12' },
  { id: '3', title: 'Calculus II Final Study Guide', course: 'MA201', type: 'Study Guide', uploader: 'Admin', date: '2023-12-01' },
  { id: '4', title: 'Physics for Engineers - Chapter 3', course: 'PH101', type: 'Notes', uploader: 'Emily White', date: '2023-09-25' },
  { id: '5', title: 'Linear Algebra Quiz 2', course: 'MA202', type: 'Question Paper', uploader: 'Michael Brown', date: '2023-11-20' },
];

export type Result = {
  subjectCode: string;
  subjectName: string;
  grade: string;
  credits: number;
};

export const mockResults: { [semester: string]: Result[] } = {
  'Semester 1': [
    { subjectCode: 'CS101', subjectName: 'Introduction to Programming', grade: 'A', credits: 4 },
    { subjectCode: 'MA101', subjectName: 'Calculus I', grade: 'B+', credits: 4 },
    { subjectCode: 'PH101', subjectName: 'Physics I', grade: 'A-', credits: 3 },
    { subjectCode: 'CH101', subjectName: 'Chemistry I', grade: 'B', credits: 3 },
  ],
  'Semester 2': [
    { subjectCode: 'CS102', subjectName: 'Data Structures', grade: 'A', credits: 4 },
    { subjectCode: 'MA102', subjectName: 'Calculus II', grade: 'A-', credits: 4 },
    { subjectCode: 'PH102', subjectName: 'Physics II', grade: 'B+', credits: 3 },
    { subjectCode: 'HU101', subjectName: 'Communication Skills', grade: 'A', credits: 2 },
  ],
};

export type Syllabus = {
  courseCode: string;
  courseName: string;
  department: string;
  url: string;
};

export const mockSyllabi: Syllabus[] = [
  { courseCode: 'CS301', courseName: 'Operating Systems', department: 'Computer Science', url: '#' },
  { courseCode: 'CS302', courseName: 'Database Management Systems', department: 'Computer Science', url: '#' },
  { courseCode: 'EE201', courseName: 'Digital Circuits', department: 'Electrical Engineering', url: '#' },
  { courseCode: 'ME205', courseName: 'Thermodynamics', department: 'Mechanical Engineering', url: '#' },
  { courseCode: 'CE301', courseName: 'Structural Analysis', department: 'Civil Engineering', url: '#' },
];

export type TimetableEntry = {
  id: string;
  time: string;
  course: string;
  location: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
};

export const mockTimetable: TimetableEntry[] = [
  { id: 't1', day: 'Monday', time: '09:00 - 10:30', course: 'CS301 Operating Systems', location: 'Hall A' },
  { id: 't2', day: 'Monday', time: '11:00 - 12:30', course: 'MA201 Calculus II', location: 'Hall B' },
  { id: 't3', day: 'Tuesday', time: '10:00 - 11:30', course: 'EE201 Digital Circuits', location: 'Lab 3' },
  { id: 't4', day: 'Tuesday', time: '13:00 - 14:30', course: 'CS301 OS Lab', location: 'Lab 1' },
  { id: 't5', day: 'Wednesday', time: '09:00 - 10:30', course: 'CS301 Operating Systems', location: 'Hall A' },
  { id: 't6', day: 'Wednesday', time: '11:00 - 12:30', course: 'MA201 Calculus II', location: 'Hall B' },
  { id: 't7', day: 'Thursday', time: '10:00 - 11:30', course: 'EE201 Digital Circuits', location: 'Lab 3' },
  { id: 't8', day: 'Friday', time: '09:00 - 10:30', course: 'ME205 Thermodynamics', location: 'Hall C' },
  { id: 't9', day: 'Friday', time: '14:00 - 15:30', course: 'HU101 Communication', location: 'Room 101' },
];

type Author = {
    name: string;
    avatarUrl: string;
};

type Reply = {
    id: string;
    author: Author;
    content: string;
    timestamp: string;
};

export type ForumPost = {
  id: string;
  title: string;
  author: Author;
  timestamp: string;
  category: string;
  content: string;
  upvotes: number;
  replies: Reply[];
  lastActivity: {
      author: string;
      timestamp: string;
  }
};

export const mockForumPosts: ForumPost[] = [
    {
        id: '1',
        title: 'Difficulty with pointer arithmetic in C++',
        author: { name: 'Alice', avatarUrl: 'https://picsum.photos/seed/alice/40/40' },
        timestamp: '2 days ago',
        category: 'CS101',
        content: "I'm having trouble understanding how pointer arithmetic works in C++, especially with arrays. Can someone explain it with a simple example?",
        upvotes: 15,
        replies: [
            { id: 'r1', author: { name: 'Bob', avatarUrl: 'https://picsum.photos/seed/bob/40/40' }, content: "Sure! Think of an array as a contiguous block of memory. When you add 1 to a pointer, it moves to the next element's address, not just by one byte.", timestamp: '2 days ago'},
            { id: 'r2', author: { name: 'Charlie', avatarUrl: 'https://picsum.photos/seed/charlie/40/40' }, content: "Bob's right. `ptr + 1` actually means `ptr + sizeof(*ptr)`. The compiler handles the size of the data type automatically.", timestamp: '1 day ago'}
        ],
        lastActivity: { author: 'Charlie', timestamp: '1 day ago'}
    },
    {
        id: '2',
        title: 'Best resources for learning Linear Algebra?',
        author: { name: 'David', avatarUrl: 'https://picsum.photos/seed/david/40/40' },
        timestamp: '5 days ago',
        category: 'MA201',
        content: 'I want to get a head start on Linear Algebra. Any recommendations for online courses or textbooks that are easy to follow?',
        upvotes: 22,
        replies: [],
        lastActivity: { author: 'David', timestamp: '5 days ago' }
    },
     {
        id: '3',
        title: 'Where can I find the schedule for the upcoming tech fest?',
        author: { name: 'Eve', avatarUrl: 'https://picsum.photos/seed/eve/40/40' },
        timestamp: '3 hours ago',
        category: 'General',
        content: "I heard there's a tech fest next month. Has the schedule been released yet?",
        upvotes: 5,
        replies: [
             { id: 'r3', author: { name: 'Frank', avatarUrl: 'https://picsum.photos/seed/frank/40/40' }, content: "Check the university's main website under the 'Events' section. It should be there.", timestamp: '2 hours ago'}
        ],
        lastActivity: { author: 'Frank', timestamp: '2 hours ago' }
    }
];
