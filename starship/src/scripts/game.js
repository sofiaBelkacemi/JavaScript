import Mobile from './mobile';
import StarShip from './starship';
import KeyManager from './keyManager';
import Saucer from './saucer';
import Shoot from './shoot';

const alea=(n) =>{
   return Math.floor(n*Math.random());
   }

export default class Game {

   #canvas;
   // à compléter

   constructor(canvas) {
      this.#canvas = canvas;
      this.context =this.#canvas.getContext("2d"); 
      this.starship= new StarShip(40,this.#canvas.height/2);
      this.keyManager = new KeyManager();
      this.saucers=[];
      this.shoots=[];
      this.score=0;
      this.scoreElement = document.getElementById("score");
      this.scoreElement.textContent = `${this.score}`;
      this.intervalID = null;
      this.start=false;
     
   }
   start() {
      this.animate();
    }
   /** donne accès au canvas correspondant à la zone de jeu */
   get canvas() {
      return this.#canvas;
   }

   addSaucer(){
      let x=this.canvas.width
      let y=alea(this.canvas.height-Saucer.Saucer_HEIGHT);
      const newSaucer=new Saucer(x,y);
      this.saucers.push(newSaucer);
      
    }
    addSaucerWithInterval(){
      if (Math.random() < 0.5) {
      let x=this.canvas.width
      let y=alea(this.canvas.height-Saucer.Saucer_HEIGHT);
      const newSaucer=new Saucer(x,y);
      this.saucers.push(newSaucer);
      }
      
    }
    setIntervalID() {
      if (this.intervalID === null) {
         this.intervalID = setInterval(() => {this.addSaucerWithInterval();}, 750);
         
     } else {
        
         clearInterval(this.intervalID);
         this.intervalID = null;
     
     }

    }
   
    addShoot(){
      let x=this.starship.x+this.starship.width;
      let y=this.starship.y+this.starship.height/2;
      const newShoot= new Shoot(x,y);
      this.shoots.push(newShoot);
     
    }
   animate(){
      this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
      if (this.starship.moving){
         this.starship.move(this.#canvas);
      }

      this.shoots.forEach(shoot=> {
         const saucer=shoot.saucerhit(this.saucers);
         console.log(`${saucer}`);
         if (saucer) {
            
            saucer.gotHit();
            this.shoots=this.shoots.filter(elt=> elt != shoot);
            this.score+=200;
            this.scoreElement.textContent = `${this.score}`;
         }
      });
      this.shoots.forEach(elt => elt.move(this.canvas));
      this.shoots= this.shoots.filter(shoot=> shoot.x<this.#canvas.width);
      this.shoots.forEach(elt => elt.draw(this.context));

      this.saucers.forEach(elt => {
         elt.move();
         if(elt.x+Saucer.Saucer_WIDTH<=0) {
            this.score-=1000;
            this.scoreElement.textContent = `${this.score}`;
         }
      });
      this.saucers = this.saucers.filter(elt => elt.x+Saucer.Saucer_WIDTH>=0);
      this.saucers.forEach(elt => elt.draw(this.context) );
       
   
       


      this.starship.draw(this.context);
 
      window.requestAnimationFrame(() => this.animate() );
      
   }

   handleMoveKeys() {
      if (this.keyManager.up) {
         this.starship.moveUp();
      } else if (this.keyManager.down) {
         this.starship.moveDown();
      } else {
         this.starship.stopMoving();
      }
   }

   keyDownActionHandler(event) {
      switch (event.key) {
         case "ArrowUp":
            this.starship.moveUp();
            break;
         case "ArrowDown":
            this.starship.moveDown();
            break;
         case" ":
         console.log('espace');
         this.addShoot();
            
      }
   }

   // Gestion des touches relâchées
   keyUpActionHandler(event) {
      switch (event.key) {
         case "ArrowUp":
         case "ArrowDown":
            this.starship.stopMoving();
            break;
      }
   }




}



