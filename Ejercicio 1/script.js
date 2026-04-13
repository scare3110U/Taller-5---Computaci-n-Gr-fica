const canvas = document.getElementById('myCanvas');
const pencil = canvas.getContext('2d'); 

function DrawCircle(x, y, radio, color) {
    pencil.beginPath(); 
    pencil.arc(x, y, radio, 0, Math.PI * 2); 
    
    pencil.strokeStyle = color;
    pencil.lineWidth = 2;       
    pencil.stroke();           
}

DrawCircle(250, 250, 250, 'red');
DrawCircle(550, 250, 250, 'blue');
DrawCircle(400, 550, 250, 'green');