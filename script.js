document.getElementById("informa").addEventListener("submit", function(e) {
    e.preventDefault();
    let Nom = document.getElementById("Nom").value;
    let sexe = document.getElementById("sexe").value;
    let Age =Number.parseInt(document.getElementById("number").value);
    let titre;
    if (sexe === "F") {
        titre = "Madame";
    } else {
        titre = "Monsieur";
    }
    let statut;
     if (Age >= 18) {
        statut = "Majeur";
    } else {
        statut = "mineur";
    }
    alert("salut," + titre + "" + Nom + ", vous avez " + Age + " ans donc vous etes " + statut + "." );
    
});