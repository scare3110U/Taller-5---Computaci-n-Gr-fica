const canvas = document.getElementById('myCanvas');
const pencil = canvas.getContext('2d');

function DrawRectangle(x, y, width, height, color) {
    pencil.strokeStyle = color;
    pencil.strokeRect(x, y, width, height);
} 

function DrawTriangle(x1, y1, x2, y2, x3, y3, color) {
    pencil.beginPath();
    pencil.moveTo(x1, y1); 
    pencil.lineTo(x2, y2); 
    pencil.lineTo(x3, y3); 
    pencil.closePath();   
    pencil.strokeStyle = color;
    pencil.stroke();
}

function DrawTrapezoid(x, y, ShortBase, LongBase, height, color) {
    const leg = (LongBase - ShortBase) / 2;
    pencil.beginPath();
    pencil.moveTo(x, y);                              
    pencil.lineTo(x + ShortBase, y);                  
    pencil.lineTo(x + ShortBase + leg, y + height); 
    pencil.lineTo(x - leg, y + height);    
    pencil.closePath();
    pencil.strokeStyle = color;
    pencil.stroke();
}

function DrawHexagon(x, y, radius, color) {
    pencil.beginPath();
    for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const px = x + radius * Math.cos(angle);
        const py = y + radius * Math.sin(angle);
        
        if (i === 0) pencil.moveTo(px, py);
        else pencil.lineTo(px, py);
    }
    pencil.closePath();
    pencil.strokeStyle = color;
    pencil.stroke();
}

DrawRectangle(50, 50, 150, 100, 'black');
DrawTriangle(300, 50, 250, 150, 350, 150, 'red');
DrawTrapezoid(500, 50, 100, 200, 80, 'blue');
DrawHexagon(150, 300, 60, 'green');