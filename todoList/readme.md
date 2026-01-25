# TP 5 : projet 2 "React"

## Mise en place du TP

  Cette mise en place est similaire à celle du TP précédent. Le dossier `tp5` contient une structure telle que celle décrite dans ce [document](https://www.fil.univ-lille.fr/~routier/enseignement/licence/js-s4/html/template-app.html).

  1. Dans le dossier `tp5/` exécutez
```bash  	  
tp5$  npm install
```  
  2. Exécutez la commande `npm run build` pour créer le dossier `./dist/` et construire un premier *bundle*
  3. Vous pouvez ouvrir le fichier `dist/index.html`, pour vérifier que tout s'est bien déroulé en consultant la console (<kbd>Ctrl Shift K</kbd>) dans laquelle vous devez lire le message `le bundle a été généré`.  

  >  Attention, le résultat <strong>ne se consulte pas</strong> avec le fichier `src/index.html` : vous devez faire vos modifications et votre travail dans le dossier `src/` **mais le résultat du travail est observé dans le dossier `dist/`**.

  4.	Pendant le TP vous devrez compléter ou créer les modules JavaScript demandés.  
    Comme dans le TP précédent, profitez des facilités offertes par Webpack pendant la phase de développement pour construire le bundle et visualiser les résultats "à chaud" en démarrant le serveur de développement :Après chaque modification, il faut générer le <q>nouveau</q> <i>bundle</i>, toujours à l'aide de la commande <code>npm run build</code> et c'est le fichier **`dist`**`/index.html` qu'il faut consulter pour avoir le résultat

```bash
tp5$  npm run dev-server
```

  **C'est la solution que l'on vous conseille d'adopter.**

  5. N'oubliez pas d'exécuter la commande <code>npm run build</code> après l'arrêt du serveur de développement pour mettre à jour le dossier `dist/`.

> NB : le dossier `dist/` ne sera pas mis sur le dépôt car il peut être regénéré à partir des sources.

## Votre travail

L'application à réaliser permet la gestion de tâches définies par une durée et auxquelles il est possible d'attribuer une priorité. On distingue les tâches à réaliser de celles déjà terminées. .

### Travail réalisé


#### comment executer le projet :
- se placer dans le dossier tp5 et executer la commande ```  npm install ``` 
- executer la commande```npm run build```  pour creer un  bundle
- executer la commande```npm run dev-server``` 


#### Travail réalisé: 
 Toutes les parties du tp on été réalisée , aucune fonctionnalité n'a été ajoutée 


#### comment utiliser l'application:

- écrire la description de la tâche dans le champ de saisie description et selectioner une durée puis appuyer sur add pour ajouter la tâche à la liste de tâches à faire.

- écrire des mots clés dans le champ de saisie filtre pour filter la liste de tâches.

- appuyer sur les carrés jaunes pour changer la priorité d'une tâche. Plus le carré est à droite,plus la tâche est prioritaire. Le carré selectionné et tous ceux avent lui deviennent rouges.La tâche quand à elle sera déplacée plus haut ou plus bas en fonction de sa priorité.

- appuyer sur d pour déclarer que la tâche a étée faite. Cette tâche sera déplacée vers la liste de tâches faites et le nombre de tâches faites augmentera.

- le bouton dans la partie tâches faites affiche un plus et le nombre de tâches faites. En appuyant dessus le bouton affiche un moins et rend visibles les tâches déja faites.En appuyant à nouveau sur le bouton, les tâches faites redeviennent cachées.
