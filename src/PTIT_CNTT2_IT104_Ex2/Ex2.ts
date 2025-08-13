class vehicle {
    protected name: string;
    protected speed: number;
    protected id: number;

    constructor(name: string, speed: number, id: number) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }

    public slowDown(): void {
        this.speed -= 10;
        console.log(`Tốc độ đã giảm xuống còn ${this.speed}`);
    }

    public speedUp(): void {
        this.speed += 10;  
        console.log(`Tốc độ đã tăng lên ${this.speed}`);
    }

    public showSpeed(): void {
        console.log(`Tốc độ hiện tại là: ${this.speed}`);
    }

    public showInfo(): void {
        console.log(`Vehicle ID: ${this.id}, Name: ${this.name}, Speed: ${this.speed}`);
    }

    


}

class Bicycle extends vehicle {
    protected gear: number;
    constructor(name: string, speed: number, id: number, gear: number) {
        super(name, speed, id);
        this.gear = gear;
    }

    showInfo(): void {
        console.log(`Bicycle ID: ${this.id}\nName: ${this.name}\nSpeed: ${this.speed}\nGear: ${this.gear}`);
    }


}

const bicycle = new Bicycle("Xe máy", 20, 1, 5);

bicycle.speedUp();
bicycle.slowDown();
bicycle.showSpeed();
bicycle.showInfo();
