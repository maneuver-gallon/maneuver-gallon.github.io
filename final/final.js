const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const width = (canvas.width = (window.innerHeight * .85));
const height = (canvas.height = (window.innerHeight * .85));

const univRadius = ((width < height) ? (height / 2) : (width / 2));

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
        ctx.lineTo((this.x + ((univRadius * .9) * Math.cos(this.a))), (this.y + ((univRadius * .9) * Math.sin(this.a))));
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
        ctx.arc(this.x, this.y, univRadius * .9, 0, Math.PI * 2);
        ctx.fillStyle = "grey";
        ctx.strokeStyle = "black";
        ctx.lineWidth = 50;
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(this.x, this.y, univRadius * 0.75, 0, Math.PI * 2);
        ctx.fillStyle = "black";
        ctx.fill();

        let path = new Path2D();
            path.moveTo(this.x, this.y / 4);
            path.lineTo(this.x * 1.03, this.y / 6);
            path.lineTo(this.x * 0.97, this.y / 6);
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
            this.strokeStyle = "white";
            this.lineWidth = 2;
            this.moveTo(0,-radius);
            this.lineTo(0,-radius + s);
            this.stroke();
            console.log(i);
            this.restore();
        }
        this.restore();
}




class Wheel {
    constructor(a, s, d){
        this.text = "00   05   10   15   20   25   30   35   40   45   50   55   60   65   70   75   80   85   90   95   ";
        this.x = univRadius;
        this.y = univRadius;
        this.radius = univRadius * .64;
        this.a = a;
        this.s = s;
        this.d = d;
    }
    
    draw(){
        ctx.beginPath();
        ctx.arc(this.x, this.y, univRadius * .5, 0, Math.PI * 2);
        ctx.fillStyle = "grey";
        ctx.fill();
        ctx.fillText("BOOBS", this.x, this.y);
        ctx.fillTextCircle(this.text, this.x, this.y, this.radius, this.a - (2 * Math.PI / 100), 20);
        ctx.radialLines(20, univRadius, univRadius, univRadius * .75, this.a - (2 * Math.PI / 100), 40);
        ctx.radialLines(100, univRadius, univRadius, univRadius * .75, this.a - (2 * Math.PI / 100), 10);
        
    }
    update() {
        this.a += (this.s * this.d);
    }
}

const pointer = new Pointer(univRadius, univRadius , 0, (Math.PI / 480), 1);
pointer.x;
pointer.y;
pointer.draw();

const wheel = new Wheel(Math.PI / 2, (Math.PI / 480), 1);
wheel.draw();

const lock = new Lock(univRadius, univRadius);
lock.draw();

function loop() {
    lock.draw();
    wheel.draw(wheel.text, wheel.x, wheel.y, univRadius * .6, wheel.a);
    wheel.update();

  requestAnimationFrame(loop);
}

loop();


let phone = document.getElementById("phone");
let curNum = 0;
let cCount = 0;
let newPhone = "";




ctx.font = "bold 30px Serif";


function clickHandler(){
    const trueA = (wheel.a % (Math.PI * 2));
    let num = 0;
    cCount += 1;
    
    num = Math.trunc(((trueA * 100) / (Math.PI * 2)));
    
    console.log(trueA * (180 / Math.PI));
    console.log(num);
    let numInt = 0;
    if (num < 0){
        numInt = -Math.trunc(num);
    }
    else{
        numInt = 100 - Math.trunc(num);
    }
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
        
        wheel.s *= 1 + 0.3;
        wheel.d *= -1;
    }
    
}

window.addEventListener("click", clickHandler);
