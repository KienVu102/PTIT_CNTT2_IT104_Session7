"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    accountNumber;
    balance;
    history;
    status;
    constructor(accountNumber, balance = 0) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = "active";
    }
    deposit(amount) {
        if (amount <= 0) {
            console.log("Số tiền nạp phải lớn hơn 0");
            return;
        }
        this.balance += amount;
        this.history.push(`Nạp: +${amount}, Số dư: ${this.balance}`);
        console.log(`Đã nạp ${amount}, số dư mới: ${this.balance}`);
    }
    withdraw(amount) {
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
    showHistory() {
        console.log(`Lịch sử giao dịch của tài khoản ${this.accountNumber}:`);
        this.history.forEach((item, index) => {
            console.log(`${index + 1}. ${item}`);
        });
    }
}
class SavingAccount extends Account {
    interestRate;
    constructor(accountNumber, balance = 0, interestRate = 0) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }
    withdraw(amount) {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0");
            return;
        }
        if (amount > this.balance) {
            console.log("Không thể rút quá số dư");
            return;
        }
        if (this.balance - amount < 0) {
            console.log("Rút không thành công: Số dư không được âm");
            return;
        }
        super.withdraw(amount);
    }
}
const savingAcc = new SavingAccount("123456789", 5000, 3.5);
savingAcc.deposit(2000);
savingAcc.withdraw(3000);
savingAcc.showHistory();
//# sourceMappingURL=Ex7.js.map