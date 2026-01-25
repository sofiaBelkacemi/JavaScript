


export default class Mobile {
  

  constructor(x,y,deltax=0,deltay=0,imageSrc) {
    
    this.image = this.#createImage(imageSrc);

    this.x = x;
    this.y=y;
    this.deltaX = deltax;
    this.deltaY=deltay;
  }

  /* draw this mobile, using the given drawing 2d context */
  draw(context) {
    context.drawImage(this.image, this.x, this.y);
    
    
  
  }

  move() {         
    this.x += this.deltaX;
    this.y += this.deltaY;
  }

  /* crée l'objet Image à utiliser pour dessiner cette balle  */
  #createImage(imageSource) {
	  const newImg = new Image();
  	newImg.src = imageSource; 
      newImg.onload = () => {
        console.log(`Image loaded: ${imageSource}`);
      };
    
  	return newImg;
  }
  get width() {
    return this.image.width;
  }
  get height() {
    return this.image.height;
  }

}