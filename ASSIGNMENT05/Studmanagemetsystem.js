
// Student Management System using JavaScript

// 1. Create an array of student objects
const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true
    }
];

// 2. Display all student records
console.log("1. ALL STUDENT RECORDS");
console.log(students);

// // 3. Display name, email and course using map()
// console.log("\n2. NAME, EMAIL AND COURSE");

// const studentDetails = students.map((student) => {
//     return {
//         name: student.name,
//         email: student.email,
//         course: student.course
//     };
// });

// console.log(studentDetails);

// // 4. Display MERN Stack students using filter()
// console.log("\n3. STUDENTS ENROLLED IN MERN STACK");

// const mernStudents = students.filter((student) => {
//     return student.course === "MERN Stack";
// });

// console.log(mernStudents);

// // 5. Display students who scored more than 75 marks
// console.log("\n4. STUDENTS WITH MARKS MORE THAN 75");

// const highScorers = students.filter((student) => {
//     return student.marks > 75;
// });

// console.log(highScorers);

// // 6. Find student whose ID is 3 using find()
// console.log("\n5. STUDENT WITH ID 3");

// const student = students.find((student) => {
//     return student.id === 3;
// });

// console.log(student);

// // 7. Sort students by marks in descending order
// console.log("\n6. STUDENTS SORTED BY MARKS (DESCENDING)");

// const sortedStudents = [...students].sort((a, b) => {
//     return b.marks - a.marks;
// });

// console.log(sortedStudents);

// // 8. Display all student names in uppercase using map()
// console.log("\n7. STUDENT NAMES IN UPPERCASE");

// const upperCaseNames = students.map((student) => {
//     return student.name.toUpperCase();
// });

// console.log(upperCaseNames);
