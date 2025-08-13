"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Con này là: ${this.name}`);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log(`${this.name} kêu MEO MEOOO`);
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log(`${this.name} kêu Grrr GÂU GÂU`);
    }
}
const cat = new Cat("Mèo");
cat.printName();
cat.makeNoise();
const dog = new Dog("Chó");
dog.printName();
dog.makeNoise();
//# sourceMappingURL=Ex3.js.map