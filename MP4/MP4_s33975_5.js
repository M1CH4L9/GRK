
var imgA;
var imgB;
var macierz;
var wybor;
var wartosc1;
var wartosc2;
var przycisk;
var reset;

function setup() {
  // Obrazy maja 512x512; ponizej zostawiamy miejsce na prosty panel.
  createCanvas(512,650);
  pixelDensity(1);
  imgA=createImage(512,512);
  imgB=createImage(512,512);
  wyczyscObraz(imgA,240,250,240);
  wyczyscObraz(imgB,240,240,250);

  macierz=makeIdentity();

  // Wszystkie te kontrolki sa tworzone przez p5.js, bez pisania HTML.
  wybor=createSelect();
  wybor.position(15,540);
  wybor.option('Przesuniecie');
  wybor.option('Skalowanie');
  wybor.option('Obrot');
  wybor.option('Pochylenie');
  wybor.changed(ustawWartosci);

  wartosc1=createInput('50','number');
  wartosc1.position(165,540);
  wartosc1.size(65);

  wartosc2=createInput('20','number');
  wartosc2.position(245,540);
  wartosc2.size(65);

  przycisk=createButton('Zastosuj');
  przycisk.position(330,540);
  przycisk.mousePressed(zastosuj);

  reset=createButton('Reset macierzy');
  reset.position(330,572);
  reset.mousePressed(resetuj);
}

function draw() {
  background(255);
  if(!keyIsDown(32)){
    image(imgA,0,0);
    fill(0);
    noStroke();
    text('Image A',10,20);
  }
  else {
    image(imgB,0,0);
    fill(0);
    noStroke();
    text('Image B',10,20);
  }

  noStroke();
  fill(0);
  textSize(12);
  text('Wartosc 1',165,533);
  text('Wartosc 2',245,533);
  text('Aktualna macierz (spacja = Image B):',12,585);
  for(var i=0;i<3;i++){
    tekst='';
    for(var j=0;j<3;j++){
      tekst=tekst+nf(macierz[i][j],1,2)+'     ';
    }
    text(tekst,15,605+i*17);
  }
}

function ustawWartosci() {
  if(wybor.value()=='Przesuniecie'){
    wartosc1.value('50');
    wartosc2.value('20');
  }
  else if(wybor.value()=='Skalowanie'){
    wartosc1.value('1.2');
    wartosc2.value('1.2');
  }
  else if(wybor.value()=='Obrot'){
    wartosc1.value('30');
    wartosc2.value('0');
  }
  else {
    wartosc1.value('0.3');
    wartosc2.value('0');
  }
}

function mouseDragged() {
  if(mouseX<0 || mouseX>=512 || mouseY<0 || mouseY>=512){
    return;
  }
  vec=makeVector(mouseX,mouseY);
  drawVector(imgA,vec);
  nowyVec=multiplyMatrixVector(macierz,vec);
  drawVector(imgB,nowyVec);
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

function wyczyscObraz(img,r,g,b) {
  img.loadPixels();
  for(var i=0;i<img.pixels.length;i+=4){
    img.pixels[i]=r;
    img.pixels[i+1]=g;
    img.pixels[i+2]=b;
    img.pixels[i+3]=255;
  }
  img.updatePixels();
}

function zastosuj() {
  a=Number(wartosc1.value());
  b=Number(wartosc2.value());
  if(!isFinite(a) || !isFinite(b)){
    return;
  }

  if(wybor.value()=='Przesuniecie'){
    nowa=makeTranslation(a,b);
  }
  else if(wybor.value()=='Skalowanie'){
    nowa=makeScale(a,b);
  }
  else if(wybor.value()=='Obrot'){
    nowa=makeRotation(a*Math.PI/180);
  }
  else {
    nowa=makeShear(a,b);
  }

  macierz=multiplyMatrixMatrix(macierz,nowa);
  odswiezObrazB();
}

function resetuj() {
  macierz=makeIdentity();
  odswiezObrazB();
}

// Gdy zmienimy macierz, przeliczamy tez to, co zostalo wczesniej narysowane.
function odswiezObrazB() {
  wyczyscObraz(imgB,240,240,250);
  imgA.loadPixels();
  imgB.loadPixels();

  for(var y=0;y<512;y++){
    for(var x=0;x<512;x++){
      pos=4*(y*512+x);
      if(imgA.pixels[pos]==0 && imgA.pixels[pos+1]==0 && imgA.pixels[pos+2]==0){
        vec=makeVector(x,y);
        nowyVec=multiplyMatrixVector(macierz,vec);
        xx=Math.round(nowyVec[0]);
        yy=Math.round(nowyVec[1]);

        if(xx>=0 && xx<512 && yy>=0 && yy<512){
          posB=4*(yy*512+xx);
          imgB.pixels[posB]=0;
          imgB.pixels[posB+1]=0;
          imgB.pixels[posB+2]=0;
          imgB.pixels[posB+3]=255;
        }
      }
    }
  }
  imgB.updatePixels();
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
