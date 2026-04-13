const canvas = document.getElementById('myCanvas');
const pencil = canvas.getContext('2d');

function DrawLine(xStart, yStart, xEnd, yEnd, color, width) {
    pencil.beginPath();         
    pencil.moveTo(xStart, yStart); 
    pencil.lineTo(xEnd, yEnd);    
    pencil.strokeStyle = color;
    pencil.lineWidth = width;       
    pencil.stroke();                
    pencil.closePath();           
}

DrawLine(0, 800, 1000, 800, 'Red', 2);
DrawLine(0, 600, 500, 800, 'Black', 2); 
DrawLine(500, 800, 1000, 600, 'Black', 2); 
DrawLine(0, 300, 500, 500, 'Blue', 2); 
DrawLine(500, 500, 1000, 300, 'Blue', 2); 
DrawLine(0, 300, 500, 100, 'Blue', 2); 
DrawLine(500, 100, 1000, 300, 'Blue', 2); 
DrawLine(500, 500, 500, 800, 'Purple', 2); 
DrawLine(0, 300, 0, 600, 'Purple', 3); 
DrawLine(1000, 300, 1000, 600, 'Purple', 3); 
DrawLine(130, 300, 500, 450, 'Grey', 2); 
DrawLine(500, 450, 870, 300, 'Grey', 2); 
DrawLine(130, 300, 500, 150, 'Grey', 2); 
DrawLine(500, 150, 870, 300, 'Grey', 2); 
DrawLine(500, 150, 500, 450, 'Purple', 2); 