

function calculPourcentage (eleve){

    let somme=0;
    let max=0; 
    let pourcentage=0; 
    for(let i=0;i<eleve.notes.length;i++)
        { 
        somme=somme+eleve.notes[i]
        max=max+10
    }
    pourcentage=(somme/max)*100
    if( pourcentage>=55)
        {
        return("l'élève"+eleve.nom+" a réussi avec "+pourcentage.toFixed(2))
    }
    else return ("l' élève"+eleve.nom+" a échoué avec "+pourcentage.toFixed(2))
    

}
let eleve={
    nom:"jean",
    notes:[6,8,6]


}
let resultat=calculPourcentage(eleve)
console.log(resultat)