"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    id;
    username;
    password;
    isLogin;
    role;
    constructor(id, username, password, role) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    login(username, password) {
        if (this.username === username && this.password === password) {
            this.isLogin = true;
            console.log("Đăng nhập thành công");
            return true;
        }
        else {
            console.log("Đăng nhập thất bại");
            return false;
        }
    }
    logout() {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Đăng xuất thành công");
        }
        else {
            console.log("Bạn chưa đăng nhập");
        }
    }
}
class userAcc extends Account {
    status;
    constructor(id, username, password, role, status) {
        super(id, username, password, role);
        this.status = status;
    }
    login(username, password) {
        if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
            return false;
        }
        return super.login(username, password);
    }
    logOut() {
        super.logout();
    }
    displayRole() {
        console.log(`Role: ${this.role}`);
    }
    showStatus() {
        console.log(`Người dùng có trạng thái : ${this.isLogin ? "logged in" : "logged out"}, trạng thái tài khoản ${this.status}`);
    }
}
const user = new userAcc(1, "user1", "password123", "user", "active");
user.login("user1", "password123");
user.showStatus();
user.logout();
user.displayRole();
const bannedUser = new userAcc(2, "user2", "pass456", "user", "banned");
bannedUser.login("user2", "pass456");
bannedUser.showStatus();
//# sourceMappingURL=Ex5.js.map