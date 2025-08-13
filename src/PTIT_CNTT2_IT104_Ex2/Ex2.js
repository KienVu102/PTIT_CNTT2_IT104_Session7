"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class vehicle {
    name;
    speed;
    id;
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown() {
        this.speed -= 10;
        console.log(`Tốc độ đã giảm xuống còn ${this.speed}`);
    }
    speedUp() {
        this.speed += 10;
        console.log(`Tốc độ đã tăng lên ${this.speed}`);
    }
    showSpeed() {
        console.log(`Tốc độ hiện tại là: ${this.speed}`);
    }
    showInfo() {
        console.log(`Vehicle ID: ${this.id}, Name: ${this.name}, Speed: ${this.speed}`);
    }
}
class Bicycle extends vehicle {
    gear;
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
        console.log(`Bicycle ID: ${this.id}\nName: ${this.name}\nSpeed: ${this.speed}\nGear: ${this.gear}`);
    }
}
const bicycle = new Bicycle("Xe máy", 20, 1, 5);
bicycle.speedUp();
bicycle.slowDown();
bicycle.showSpeed();
bicycle.showInfo();
//# sourceMappingURL=Ex2.js.map