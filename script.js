function genererCV(){

let nom = document.getElementById("nom").value
let email = document.getElementById("email").value
let tel = document.getElementById("tel").value
let etudes = document.getElementById("etudes").value
let competences = document.getElementById("competences").value

let cv = `
<h2>${nom}</h2>
<p>Email : ${email}</p>
<p>Téléphone : ${tel}</p>

<h3>Études</h3>
<p>${etudes}</p>

<h3>Compétences</h3>
<p>${competences}</p>
`

document.getElementById("cv").innerHTML = cv

}

function telechargerPDF(){

let element = document.getElementById("cv")

html2pdf().from(element).save()

}