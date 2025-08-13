abstract class Person {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    public displayInfo(): void {
        console.log(`Tên: ${this.name}`);
    }
}

class Student extends Person {
    public studentId: number;

    constructor(name: string, studentId: number) {
        super(name);
        this.studentId = studentId;
    }

    public displayInfo(): void {
        console.log(`Sinh viên: ${this.name}, Mã sinh viên: ${this.studentId}`);
    }
}

class Teacher extends Person {
    public subject: string;

    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }

    public displayInfo(): void {
        console.log(`Giảng viên: ${this.name}, Môn học: ${this.subject}`);
    }
}

const student = new Student("Nguyễn Văn A", 1);
student.displayInfo();

const teacher = new Teacher("Nguyễn Văn B", "Toán");
teacher.displayInfo();