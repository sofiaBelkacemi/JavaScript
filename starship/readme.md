# TP 3 : Projet 1 - starship

## Mise en place du TP

  Cette mise en place est similaire à celle du TP précédent. Le dossier `tp3` contient une structure telle que celle décrite dans ce [document](https://www.fil.univ-lille.fr/~routier/enseignement/licence/js-s4/html/template-app.html).  
  
  1. Dans le dossier `tp3/` exécutez
```bash  	  
tp3$  npm install
```  
  2. Exécutez la commande `npm run build` pour créer le dossier `./dist/` et construire un premier *bundle*
  3. Vous pouvez ouvrir le fichier `dist/index.html`, pour vérifier que tout s'est bien déroulé en consultant la console (<kbd>Ctrl Shift K</kbd>) dans laquelle vous devez lire le message `le bundle a été généré`.  

  >  Attention, le résultat <strong>ne se consulte pas</strong> avec le fichier `src/index.html` : vous devez faire vos modifications et votre travail dans le dossier `src/` **mais le résultat du travail est observé dans le dossier `dist/`**.

  4.	Pendant le TP vous devrez compléter ou créer les modules JavaScript demandés.  
    Comme dans le TP précédent, profitez des facilités offertes par Webpack pendant la phase de développement pour construire le bundle et visualiser les résultats "à chaud" en démarrant le serveur de développement :Après chaque modification, il faut générer le <q>nouveau</q> <i>bundle</i>, toujours à l'aide de la commande <code>npm run build</code> et c'est le fichier **`dist`**`/index.html` qu'il faut consulter pour avoir le résultat

```bash
tp3$  npm run dev-server
```

  **C'est la solution que l'on vous conseille d'adopter.**

  5. N'oubliez pas d'exécuter la commande <code>npm run build</code> après l'arrêt du serveur de développement pour mettre à jour le dossier `dist/`.

> NB : le dossier `dist/` ne sera pas mis sur le dépôt car il peut être regénéré à partir des sources.

## Votre travail

Expliquez ici comment exécuter votre projet. Vous pouvez également ajouter toute précision utile sur votre travail.###
comment executer le projet :
- se placer dans le dossier tp3 et executer la commande ```  npm install ``` 
- executer la commande```npm run build```  pour creer un  bundle
- executer la commande```npm run dev-server``` 



### Travail réalisé: 
 Toutes les parties du tp on été réalisée , aucune fonctionnalité n'a été ajoutée 

#### pour jouer :
 - apuyer avec la souris sur le bouton représentant une seule soucoupe ( en bas à gauche ) pour faire apparaitre une soucoupe ennemie sur l'écran .
 - apuyer avec la souris sur le bouton représentant une infinité de soucoupe ( en bas au milieu ) pour faire apparaitre un nombre aléatoire de soucoupe de mannière continue. Un nouvel appui sur ce boutton arrète le flot de soucoupes.
 -  faire bouger le vaisseau du joueur vers le haut ou vers le bas à l'aide des touches flèche haut et flèche bas respectivement
 -  un appui sur la touche espace crée un tir 
 - lorsqu'une soucoupe ennemie est touchée ,  le score augmente de 200 points .
 - Si une soucoupe ennemie arrive là sortir du jeu par la gauche, le score est diminué de 1000 points .