var imgA;
var imgB; 
function setup() {
    createCanvas(512,512);
    background(255);  
    imgA = createImage(512,512);
    imgB = createImage(512,512);
    imgA.loadPixels();
    imgB.loadPixels();
    var d = pixelDensity();
    for(var i=0; i<512*512*4*d; i+=4) {
      imgA.pixels[i]=240;
      imgA.pixels[i+1]=250;
      imgA.pixels[i+2]=240;
      imgA.pixels[i+3]=255;
      imgB.pixels[i]=240;
      imgB.pixels[i+1]=240;
      imgB.pixels[i+2]=250;
      imgB.pixels[i+3]=255;
    }
    imgA.updatePixels();
    imgB.updatePixels();
  //macierz=makeIdentity();
  //macierz = makeTranslation(50, 100);
  macierz=makeScale(2,2);
  //macierz=makeRotation(30/180*Math.PI);
  //macierz=makeShear(1,0);
}
function draw() {
    if (!keyIsDown(32)) {
      image(imgA,0,0);
      text('Image A',10,20);
    } else {
      image(imgB,0,0);
      text('Image B',10,20);
  }
}

function makeVector(x, y){
  return[x, y, 1];
}

function drawVector(img, vec){
  img.set(vec[0], vec[1], color(0));
  img.updatePixels();
}

function mouseDragged(){
  vec = makeVector(mouseX, mouseY);
  drawVector(imgA, vec);

  nowyVec = multiplyMatrixVector(macierz, vec);
  drawVector(imgB, nowyVec);
}

function makeIdentity(){
  return [[1, 0, 0],[0, 1, 0],[0, 0, 1]];
}

function makeTranslation(tx, ty){
  return [[1, 0, tx],[0, 1, ty],[0, 0, 1]];
}

function makeScale(sx, sy){
  return [[sx, 0, 0],[0, sy, 0],[0, 0, 1]];
}

function makeRotation(theta){
  return [[Math.cos(theta), Math.sin(theta), 0],[Math.sin(theta), Math.cos(theta), 0],[0, 0, 1]];
}

function makeShear(shx, shy){
  return [[1, shx, 0],[shy, 1, 0],[0, 0, 1]];
}

console.log(makeIdentity());
console.log(makeTranslation(67,67));
console.log(makeScale(6,7));
console.log(makeRotation(30/180*Math.PI));
console.log(makeShear(1,0));

function multiplyMatrixVector(macierz, vec){
  wynik = []

  for(i=0;i<3;i++){
    suma = 0;

    for (j=0; j<3; j++){
      suma = suma + macierz[i][j]*vec[j];
    }

    wynik[i] = suma;
  }

  return wynik;
}