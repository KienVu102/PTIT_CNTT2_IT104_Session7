class Account {
    public id: number;
    public username: string;
    private password: string;
    public isLogin: boolean;
    public role: string;

    constructor(id: number, username: string, password: string, role: string) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }

    public login(username: string, password: string): boolean {
        if (this.username === username && this.password === password) {
            this.isLogin = true;
            console.log("Đăng nhập thành công");
            return true;
        } else {
            console.log("Đăng nhập thất bại");
            return false;
        }
    }

    public logout(): void {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Đăng xuất thành công");
        } else {
            console.log("Bạn chưa đăng nhập");
        }
    }
}

class UserAcc extends Account {
    public status: string;

    constructor(id: number, username: string, password: string, role: string, status: string) {
        super(id, username, password, role);
        this.status = status;
    }
    
    public login(username: string, password: string): boolean {
        if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
            return false;
        }
        return super.login(username, password);
    }

    public showStatus(): void {
        console.log(`Người dùng có trạng thái đăng nhập: ${this.isLogin ? "logged in" : "logged out"}, trạng thái tài khoản: ${this.status}`);
    }
}

class AdminAcc extends Account {
    public banUser(user: UserAcc): void {
        user.status = "banned";
        user.isLogin = false; 
        console.log(`Tài khoản ${user.username} đã bị khóa`);
    }
}

const user = new UserAcc(1, "user1", "password123", "user", "active");
user.login("user1", "password123");
user.showStatus();
user.logout();

const bannedUser = new UserAcc(2, "user2", "pass456", "user", "banned");
bannedUser.login("user2", "pass456");
bannedUser.showStatus();

const admin = new AdminAcc(100, "admin1", "adminpass", "admin");
admin.banUser(user);
user.showStatus();
user.login("user1", "password123");
