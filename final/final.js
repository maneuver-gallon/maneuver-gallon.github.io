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
        ctx.lineTo((this.x + ((height / 4) * Math.cos(this.a))), (this.y + ((height / 4) * Math.sin(this.a))));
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
        ctx.arc(this.x, this.y, height / 4, 0, Math.PI * 2);
        ctx.fillStyle = "grey";
        ctx.strokeStyle = "black";
        ctx.lineWidth = 50;
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(this.x, this.y, height / 5.2, 0, Math.PI * 2);
        ctx.fillStyle = "black";
        ctx.fill();

        let path = new Path2D();
            path.moveTo(this.x, this.y / 2.38);
            path.lineTo(this.x * 1.03, this.y / 3.05);
            path.lineTo(this.x * 0.97, this.y / 3.05);
            path.closePath();
        ctx.fillStyle = "red";
        ctx.fill(path);

    }
}

CanvasRenderingContext2D.prototype.fillTextCircle = function(text,x,y,radius,a, s){
        let numRadsPerLetter = 2*Math.PI / text.length;
        this.save();
        this.translate(x,y);
        this.rotate(a);

        for(var i=0;i<text.length;i++){
            this.save();
            this.rotate(i*numRadsPerLetter);
            this.fillStyle = "white";
            this.font = s + "px Monospace"
            this.fillText(text[i],0,-radius);
            this.restore();
        }
        this.restore();
}

CanvasRenderingContext2D.prototype.radialLines = function(c,x,y,radius,a, s){
        let numRadsPerLine = 2*Math.PI / c;
        this.save();
        this.translate(x,y);
        this.rotate(a);

        for(var i=0;i<c;i++){
            this.save();
            this.rotate(i*numRadsPerLine);
            this.beginPath();
            this.fillStyle = "white";
            this.lineWidth = 2;
            this.moveTo(0,-radius);
            this.lineTo(0, -radius + 2);
            this.stroke();
            this.restore();
        }
        this.restore();
}




class Wheel {
    constructor(a, s, d){
        this.text = "00   05   10   15   20   25   30   35   40   45   50   55   60   65   70   75   80   85   90   95   ";
        this.x = height / 3;
        this.y = height / 3;
        this.radius = height / 6;
        this.a = a;
        this.s = s;
        this.d = d;
    }
    
    draw(){
        ctx.beginPath();
        ctx.arc(this.x, this.y, height / 8, 0, Math.PI * 2);
        ctx.fillStyle = "grey";
        ctx.fill();
        ctx.fillTextCircle(this.text, this.x, this.y, this.radius * .8, this.a - (2 * Math.PI / 200), 15);
        ctx.fillTextCircle("| | | | | | | | | | | | | | | | | | | | ", this.x, this.y, this.radius, this.a - (2 * Math.PI / 100), 20);
        ctx.fillTextCircle("| | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | ", this.x, this.y, this.radius * 1.08, this.a - (2 * Math.PI / 150), 10);
        
    }
    update() {
        this.a += (this.s * this.d);
    }
}

const testP = new Pointer(height / 3, height / 3 , 0, (Math.PI / 480), 1);
testP.x;
testP.y;
testP.draw();

const testW = new Wheel(Math.PI / 2, (Math.PI / 360), 1);
testW.draw();

const lock = new Lock(height / 3, height / 3);
lock.draw();

function loop() {
    lock.draw();
    testW.draw(testW.text, testW.x, testW.y, height / 6, testW.a);
    testW.update();

  requestAnimationFrame(loop);
}

loop()


let phone = document.getElementById("phone");
let curNum = 0;
let cCount = 0;
let newPhone = "";




ctx.font = "bold 30px Serif";


function clickHandler(){
    const trueA = (testW.a % (Math.PI * 2));
    let num = 0;
    cCount += 1;
    if (trueA < 0){
        num = 100 + ((trueA * 100) / (Math.PI * 2));
    }
    else {
        num = ((trueA * 100) / (Math.PI * 2));
    }
    console.log(trueA * (180 / Math.PI));
    console.log(num);
    let numInt = 100 - Math.trunc(num);
    if (numInt < 10){
        newPhone += "0" + numInt;
    }
    else{
        newPhone += numInt;
    }
    phone.setAttribute("value", newPhone);
    if (cCount >= 5){
        window.alert("You entered:" + " " + newPhone + "! Thank you!");
    }
    else {
        testW.s *= 1 + 0.1;
        testW.d *= -1;
    }
    
}
ctx.radialLines(10, height / 3, height / 3, height / 8, 0);
window.addEventListener("click", clickHandler);
