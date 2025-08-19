const emailListEl = document.getElementById('email-list');  //// la <ul> in cui metto le email generate

//reloadBtn il bottone ricarica le email.
const reloadBtn = document.getElementById('reload-btn');

//funzione che svuota la lista (così sostituisco le email vecchie).

function fetchEmails() {
  emailListEl.innerHTML = ""; 

//Ciclo for: lo ripeto 10 volte(?)

  for (let i = 0; i < 10; i++) {
    axios.get('https://flynn.boolean.careers/exercises/api/random/mail')  //faccio la richiesta HTTP GET all’endpoint flynn.boolean ecc ecc
      .then(response => {   //funzione asincrona
        const email = response.data.response;
        const li = document.createElement('li');
        li.textContent = email;   //Creo un nuovo <li> e ci metto il testo = email.
        emailListEl.appendChild(li);
      })
      .catch(error => {
        console.error("Errore nel recupero email:", error);        
      });
  }
}

fetchEmails(); // ricarica le email all'avvio



reloadBtn.addEventListener('click', fetchEmails); //attacco un listener al bottone: quando l’utente clicca, richiamo fetchEmails() e sostituisco la lista con 10 nuove email.
