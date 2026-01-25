import Mobile from './mobile';
import Saucer from './saucer';
// la source de l'image starship
import shootImgSrc from './assets/images/tir.png';

export default class Shoot extends Mobile{
    static Shoot_HEIGHT = 8;
    static Shoot_WIDTH = 32;
    constructor(x,y,deltax=8,deltay=0) {
        super(x, y,deltax,deltay,shootImgSrc);
        
        this.moving=1;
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

      collisionWith(mobile ){
        return (this.x+Shoot.Shoot_WIDTH >= mobile.x)&& (this.y>=mobile.y)&&(this.y<=mobile.y+mobile.height);
      }

      saucerhit(saucers) {
        const matchingSaucers = saucers.filter(saucer => !saucer.isHit && this.collisionWith(saucer));
    
        let hitSaucer = null;
        matchingSaucers.forEach(saucer => {
            if (!hitSaucer) {
                hitSaucer = saucer;
            }
        });
    
        return hitSaucer;
    }
    
/*
      saucerhit(saucers) {
        return saucers.find(saucer => !saucer.isHit && this.collisionWith(saucer)) || null;
    }
      */

}