import Mobile from './mobile';

// la source de l'image starship
import starshipImgSrc from './assets/images/vaisseau-ballon-petit.png';

export default class StarShip extends Mobile{

    constructor(x,y,deltax=0,deltay=8) {
        super(x, y,deltax,deltay,starshipImgSrc);
        
        this.moving=0;
    }

    get up() {
        return this.moving==-1;
    }
    get down() {
        return this.moving==1;
    }

    moveUp(){
        this.deltaY =- 8;
        this.moving = -1;
    } 
    moveDown(){
        this.deltaY = 8;
        this.moving = 1;
    } 
    move(canvas){
        if (this.y + this.deltaY <= canvas.height - this.height && this.y + this.deltaY >=0) {
         super.move();
        }

    }

    stopMoving() {
        this.deltaX = 0;
        this.deltaY = 0;
        this.moving = 0;
      
      }

}