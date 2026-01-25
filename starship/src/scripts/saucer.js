import Mobile from './mobile';

// la source de l'image starship
import saucerImgSrc from './assets/images/flyingSaucer-petit.png';

export default class Saucer extends Mobile{
    
    static Saucer_HEIGHT = 36;
    static Saucer_WIDTH= 48;
    constructor(x,y,deltax=-3,deltay=0) {
        super(x, y,deltax,deltay,saucerImgSrc);
        this.isHit = false; 
        this.moving=1;
    }

    
    gotHit(){
        this.isHit=true;
        this.deltaX=0;
        this.deltaY=3;
    }

    
    move(){
         super.move();
        

    }


}