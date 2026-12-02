
var imgA;
var imgB;

function setup() {
  createCanvas(512,512);
  pixelDensity(1);
  background(255);

  imgA=createImage(512,512);
  imgB=createImage(512,512);
  imgA.loadPixels();
  imgB.loadPixels();

  d=pixelDensity();
  for(i=0;i<512*512*4*d;i+=4){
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

  przesuniecie=makeTranslation(100,40);
  obrot=makeRotation(Math.PI/9);
  skala=makeScale(0.7,0.7);

  // A: najpierw skala, potem obrot, na koncu przesuniecie.
  macierzA=multiplyMatrixMatrix(przesuniecie,
           multiplyMatrixMatrix(obrot,skala));

  // B: najpierw obrot, potem przesuniecie, na koncu skala.
  macierzB=multiplyMatrixMatrix(skala,
           multiplyMatrixMatrix(przesuniecie,obrot));
}

function draw() {
  if(!keyIsDown(32)){
    image(imgA,0,0);
    noStroke();
    fill(0);
    text('Image A',10,20);
  }
  else {
    image(imgB,0,0);
    noStroke();
    fill(0);
    text('Image B',10,20);
  }
}

function makeVector(x,y) {
  return [x,y,1];
}

function drawVector(img,vec) {
  x=Math.round(vec[0]);
  y=Math.round(vec[1]);
  if(x<0 || x>=512 || y<0 || y>=512){
    return;
  }
  img.set(x,y,color(0));
  img.updatePixels();
}

function mouseDragged() {
  if(mouseX<0 || mouseX>=512 || mouseY<0 || mouseY>=512){
    return;
  }
  vec=makeVector(mouseX,mouseY);

  vecA=multiplyMatrixVector(macierzA,vec);
  vecB=multiplyMatrixVector(macierzB,vec);

  drawVector(imgA,vecA);
  drawVector(imgB,vecB);
}

function makeIdentity() {
  return [[1,0,0],
          [0,1,0],
          [0,0,1]];
}

function makeTranslation(tx,ty) {
  return [[1,0,tx],
          [0,1,ty],
          [0,0,1]];
}

function makeScale(sx,sy) {
  return [[sx,0,0],
          [0,sy,0],
          [0,0,1]];
}

function makeRotation(angle) {
  return [[Math.cos(angle),-Math.sin(angle),0],
          [Math.sin(angle), Math.cos(angle),0],
          [0,0,1]];
}

function makeShear(shx,shy) {
  return [[1,shx,0],
          [shy,1,0],
          [0,0,1]];
}

function multiplyMatrixVector(macierz,vec) {
  wynik=[];
  for(var i=0;i<3;i++){
    suma=0;
    for(var j=0;j<3;j++){
      suma=suma+macierz[i][j]*vec[j];
    }
    wynik[i]=suma;
  }
  return wynik;
}

function multiplyMatrixMatrix(M,N) {
  wynik=[];
  for(var i=0;i<3;i++){
    wynik[i]=[];
    for(var j=0;j<3;j++){
      suma=0;
      for(var k=0;k<3;k++){
        suma=suma+M[i][k]*N[k][j];
      }
      wynik[i][j]=suma;
    }
  }
  return wynik;
}
