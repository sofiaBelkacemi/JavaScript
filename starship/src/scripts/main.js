
// importation de la classe Game.js
import Game from './game.js';

// mise en place de l'action des clics sur les boutons + les gestionnaires du clavier pour contrôler Greedy
const init = () => {
   const canvas = document.getElementById("stars");
   const game = new Game(canvas);
   game.animate();
   window.addEventListener('keydown', game.keyDownActionHandler.bind(game));
   window.addEventListener('keyup', game.keyUpActionHandler.bind(game));
   window.addEventListener(' ', game.keyDownActionHandler.bind(game));

   //document.getElementById("nouvelleSoucoupe").addEventListener("click", () => game.addSaucer()  );
   document.getElementById("nouvelleSoucoupe").addEventListener("click", () => {
      game.addSaucer();
      // Perdre le focus du bouton après le clic
      document.activeElement.blur();
   });

   document.getElementById("flotteSoucoupes").addEventListener("click", () => {
      game.setIntervalID();

      document.activeElement.blur();
   });
  
}

window.addEventListener("load", init);

//
console.log('le bundle a été généré');
