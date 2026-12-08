const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const width = (canvas.width = (window.innerWidth * .85));
const height = (canvas.height = (window.innerHeight * .85));

const cnvCenter = ((width > height) ? height / 2 : width / 2);

ctx.beginPath();
ctx.strokeStyle = "black";
ctx.lineWidth = 55 * cnvCenter / 400;
ctx.arc(cnvCenter, cnvCenter * .49, cnvCenter * .6 * .7, 0, Math.PI, true);
ctx.stroke();

ctx.beginPath();
ctx.strokeStyle = "grey";
ctx.lineWidth = 50 * cnvCenter / 400;
ctx.arc(cnvCenter, cnvCenter * .49, cnvCenter * .6 * .7, 0, Math.PI, true);
ctx.stroke();

ctx.beginPath();
ctx.arc(cnvCenter, cnvCenter * 0.9 * 1.05, cnvCenter * .7, 0, Math.PI * 2);
ctx.fillStyle = "grey";
ctx.strokeStyle = "black";
ctx.lineWidth = 2;
ctx.fill();
ctx.stroke();

// Pointer is unused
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
        ctx.lineTo((this.x + ((cnvCenter * .9) * Math.cos(this.a))), (this.y + ((cnvCenter * .9) * Math.sin(this.a))));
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
        ctx.arc(this.x, this.y, cnvCenter * .9 * .7, 0, Math.PI * 2);
        ctx.fillStyle = "grey";
        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();

        let path = new Path2D();
            path.moveTo(this.x, this.y * .45);
            path.lineTo(this.x * 1.02, this.y * .4);
            path.lineTo(this.x * 0.98, this.y * .4);
            path.closePath();
        ctx.fillStyle = "darkred";
        ctx.fill(path);

    }
}

CanvasRenderingContext2D.prototype.textCircle = function(x,y,radius,a, s){
        
        this.save();
        this.translate(x,y);
        this.rotate(a);

        for(var i=0;i<96;i += 5){
            this.save();
            this.rotate(i * Math.PI * 2 / 100);
            this.fillStyle = "white";
            this.font = (s * cnvCenter * .7 / 200) + "pt Monospace";
            if (i < 10){
                this.fillText("0" + i,0,-radius);
            }
            else{
                this.fillText(i,0,-radius);
            }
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
            // console.log(i);
            this.restore();
        }
        this.restore();
}

CanvasRenderingContext2D.prototype.rotateText = function(text,x,y,a,s){
        this.save();
        this.translate(x,y);
        this.rotate(a);
        this.font = s + "pt Roboto";
        this.fillStyle = "black";
        this.fillText(text, -210, 40);
        this.restore();
}


class Wheel {
    constructor(a, s, d){
        this.text = "00   05   10   15   20   25   30   35   40   45   50   55   60   65   70   75   80   85   90   95   ";
        this.x = cnvCenter;
        this.y = cnvCenter * 1.05;
        this.radius = cnvCenter * .63 * .7;
        this.a = a;
        this.s = s;
        this.d = d;
    }
    
    draw(){
        ctx.beginPath();
        ctx.arc(this.x, this.y, cnvCenter * 0.83 * .7, 0, Math.PI * 2);
        ctx.fillStyle = "black";
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, cnvCenter * .4 * .7, 0, Math.PI * 2);
        ctx.strokeStyle = "grey";
        ctx.stroke();
        ctx.textCircle(this.x, this.y, this.radius, this.a - (2 * Math.PI / 100), 16);
        ctx.radialLines(20, this.x, this.y, cnvCenter * .83 * .7, this.a - (2 * Math.PI / 100), 40 * cnvCenter / 400);
        ctx.radialLines(100, this.x, this.y, cnvCenter * .83 * .7, this.a - (2 * Math.PI / 100), 15 * cnvCenter / 400);

        // ctx.rotateText("Muster", cnvCenter, cnvCenter, this.a - (2 * Math.PI / 100), 10);
        
    }
    update() {
        this.a += (this.s * this.d);
    }
}

const pointer = new Pointer(cnvCenter, cnvCenter , 0, (Math.PI / 480), 1);

const wheel = new Wheel(Math.PI / 2, (Math.PI / 480), 1);
wheel.draw();

const lock = new Lock(cnvCenter, cnvCenter * 1.05);
lock.draw();

function loop() {
    
    wheel.draw(wheel.text, wheel.x, wheel.y, cnvCenter * .6, wheel.a);
    wheel.update();

  requestAnimationFrame(loop);
}

loop();


let phone = document.getElementById("phone");
let curNum = 0;
let cCount = 0;
let newPhone = "";
let isDisabled = false;







function clickHandler(){
    if (isDisabled == false){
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
    let neatPhone = newPhone.replace(/(\d{3})(\d{3})(\d{4})/, "($1)-$2-$3")
    
    phone.innerText = neatPhone;
    if (cCount >= 5){
        isDisabled = true;
        submit.removeAttribute("disabled");
        sDis = false;
        idiot.removeAttribute("disabled");
        iDis = false;
        cCount = 0;
        wheel.s = (Math.PI / 480);
        wheel.d = 1;
    }
    else {
        
        wheel.s *= 1 + 0.35;
        wheel.d *= -1;
    }
    }
}

canvas.addEventListener("click", clickHandler);

let submit = document.getElementById("submit");
let idiot = document.getElementById("idiot");

let sDis = true;
let iDis = true;

submit.addEventListener("click", function(){
    if (sDis == false){
    sDis = true;
    iDis = true;
    window.alert("You entered:" + " " + phone.innerText + "! Thank you!");
    }
});

idiot.addEventListener("click", function(){
    if (iDis == false){
    sDis = true;
    iDis = true;
    newPhone = "";
    neatPhone = "(XXX)-XXX-XXXX";
    phone.innerText = neatPhone;
    isDisabled = false;
    }
});