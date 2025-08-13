abstract class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }
    
    public abstract makeNoise(): void;

    public printName(): void {
        console.log(`Con này là: ${this.name}`);
    }
}

class Cat extends Animal {
    makeNoise(): void {
        console.log(`${this.name} kêu MEO MEOOO`);
    }
}

class Dog extends Animal {
    makeNoise(): void {
        console.log(`${this.name} kêu Grrr GÂU GÂU`);
    }
}

const cat = new Cat("Mèo");
cat.printName();
cat.makeNoise();


const dog = new Dog("Chó");
dog.printName();
dog.makeNoise();
