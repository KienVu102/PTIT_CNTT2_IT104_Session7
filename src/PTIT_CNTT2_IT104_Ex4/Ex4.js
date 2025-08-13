"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    displayInfo() {
        console.log(`Tên: ${this.name}`);
    }
}
class Student extends Person {
    studentId;
    constructor(name, studentId) {
        super(name);
        this.studentId = studentId;
    }
    displayInfo() {
        console.log(`Sinh viên: ${this.name}, Mã sinh viên: ${this.studentId}`);
    }
}
class Teacher extends Person {
    subject;
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Giảng viên: ${this.name}, Môn học: ${this.subject}`);
    }
}
const student = new Student("Nguyễn Văn A", 1);
student.displayInfo();
const teacher = new Teacher("Nguyễn Văn B", "Toán");
teacher.displayInfo();
//# sourceMappingURL=Ex4.js.map