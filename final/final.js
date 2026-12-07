const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const width = (canvas.width = window.innerWidth);
const height = (canvas.height = window.innerHeight);

class Pointer {
    constructor(x, y, a, s, d){
        this.x = x;
        this.y = y;
        this.a = a;
        this.s = s;
        this.d = d;
    }
    draw() {
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo((this.x + (350 * Math.cos(this.a))), (this.y + (350 * Math.sin(this.a))));
        ctx.strokeStyle = "black";
        ctx.fillStyle = "black";
        ctx.lineWidth = 10;
        ctx.stroke();
    }
    update() {
        this.a += (this.s * this.d);
    }
}

class Lock {
    constructor(x, y){
        this.x = x;
        this.y = y;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 350, 0, Math.PI * 2);
        ctx.fillStyle = "grey";
        ctx.strokeStyle = "black";
        ctx.lineWidth = 50;
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(this.x, this.y, 250, 0, Math.PI * 2);
        ctx.fillStyle = "black";
        ctx.fill();
    }
}

const testP = new Pointer(height / 2, height / 2 , 0, (Math.PI / 480), 1);
testP.x;
testP.y;
testP.draw();

const lock = new Lock(height / 2, height / 2);
lock.draw();

function loop() {
    lock.draw();
    testP.draw();
    testP.update();
    lock.draw();
    testP.draw();
    testP.update();

  requestAnimationFrame(loop);
}

loop();

let phone = document.getElementById("phone");
let curNum = 0;
let cCount = 0;
let newPhone = "";

function clickHandler(){
    const trueA = (testP.a % (Math.PI * 2));
    let num = 0;
    cCount += 1;
    if (trueA < 0){
        num = 10 + ((trueA * 10) / (Math.PI * 2));
    }
    else {
        num = ((trueA * 10) / (Math.PI * 2));
    }
    console.log(num);
    let numInt = Math.trunc(num);
    newPhone += numInt;
    phone.setAttribute("value", newPhone);
    if (cCount >= 10){
        window.alert("You entered:" + " " + newPhone + "! Thank you!");
    }
    else {
        testP.s *= 1 + (0.82 ** cCount);
        testP.d *= -1;
    }
    
}

window.addEventListener("click", clickHandler);