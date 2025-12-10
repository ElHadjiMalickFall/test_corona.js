
let pourcentage= 0;

let questions = [
  "Avez-vous de la fièvre ? (oui/non)",
  "Avez-vous des vomissements ? (oui/non)",
  "Avez-vous la diarrhée ? (oui/non)",
  "Avez-vous des maux de tête ? (oui/non)",
  "Avez-vous de la toux ? (oui/non)"
];


for (let i = 0; i < questions.length; i++) {
  let reponse = prompt(questions[i]); 
  if (reponse === "oui") {
    pourcentage += 20; 
  }
}

alert("Votre risque estimé de corona est de : " + pourcentage + "%");
if (pourcentage === 0) {
  alert("Aucun symptôme détecté, restez vigilant !");
} else if (pourcentage <= 40) {
  alert("Risque faible, surveillez vos symptômes.");
} else if (pourcentage<= 80) {
  alert("Risque moyen, prenez des précautions.");
} else {
  alert("Risque élevé, consultez rapidement un médecin !");
}