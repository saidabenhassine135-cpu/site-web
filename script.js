// Quiz

// id du bouton radio de la bonne réponse de chaque question
var bonnes = ["q1a", "q2b", "q3c", "q4d", "q5a", "q6b", "q7c", "q8d", "q9a", "q10b"];

// texte des bonnes réponses
var reponses = ["Institut International de Technologie", "Sfax", "Université Nord Américaine Privée", "2012", "Ingénieurs", "Génie Informatique", "Médecine", "ISB", "iit.tn", "3 ans"];

// appelée par le bouton "Voir ma note"
function corrigerQuiz() {
    var note = 0;
    var liste = document.getElementById("liste");
    liste.innerHTML = "";

    for (var i = 0; i < bonnes.length; i++) {
        var bloc = document.getElementById("f" + (i + 1));

        if (document.getElementById(bonnes[i]).checked) {
            note = note + 1;
            bloc.style.backgroundColor = "#dcf3e3";   // vert : juste
        } else {
            bloc.style.backgroundColor = "#fde0e0";   // orange : faux
        }

        // ajouter la bonne réponse dans la liste
        var element = document.createElement("li");
        element.textContent = reponses[i];
        liste.appendChild(element);
    }

    document.getElementById("note").value = note + " / " + bonnes.length;
    document.getElementById("correction").style.display = "block";
    alert("Votre note est : " + note + " / " + bonnes.length);
}

// appelée par le bouton "Recommencer"
function effacerCouleurs() {
    for (var i = 1; i <= bonnes.length; i++) {
        document.getElementById("f" + i).style.backgroundColor = "white";
    }
    document.getElementById("correction").style.display = "none";
}
