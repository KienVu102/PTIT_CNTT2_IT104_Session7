class Account {
    public accountNumber: string;
    protected balance: number;
    protected history: string[];
    protected status: string;

    constructor(accountNumber: string, balance: number = 0) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = "active";
    }

    public deposit(amount: number): void {
        if (amount <= 0) {
            console.log("Số tiền nạp phải lớn hơn 0");
            return;
        }
        this.balance += amount;
        this.history.push(`Nạp: +${amount}, Số dư: ${this.balance}`);
        console.log(`Đã nạp ${amount}, số dư mới: ${this.balance}`);
    }

    public withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0");
            return;
        }
        if (amount > this.balance) {
            console.log("Số dư không đủ để rút");
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút: -${amount}, Số dư: ${this.balance}`);
        console.log(`Đã rút ${amount}, số dư mới: ${this.balance}`);
    }

    public showHistory(): void {
        console.log(`Lịch sử giao dịch của tài khoản ${this.accountNumber}:`);
        this.history.forEach((item, index) => {
            console.log(`${index + 1}. ${item}`);
        });
    }
}

class CheckingAccount extends Account {
    public overdraftLimit: number;

    constructor(accountNumber: string, balance: number = 0, overdraftLimit: number = 0) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }

    public withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0");
            return;
        }
        if (amount > this.balance + this.overdraftLimit) {
            console.log(`Rút thất bại: Vượt quá hạn mức thấu chi ${this.overdraftLimit}`);
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút: -${amount}, Số dư: ${this.balance}`);
        console.log(`Đã rút ${amount}, số dư mới: ${this.balance}`);
    }
}

const checkingAcc = new CheckingAccount("987654321", 1000, 500);
checkingAcc.deposit(500);
checkingAcc.withdraw(1200);
checkingAcc.withdraw(500);  
checkingAcc.showHistory();
