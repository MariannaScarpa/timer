/************************** LOADING *****************************/

// Il <div> della pagina che funge da progress-bar
const progressBar = document.getElementById("progress");
const ogniTot = 100;
let incremento = 0;
let load;

//incremento progressBar

document.getElementById("play-btn").addEventListener("click", function () {
	console.log("Premuto Play!");

	load = setInterval(function () {
		if (incremento < 100) {
			incremento++;
			progressBar.style.width = incremento + "%";
		} else {
			document.getElementById("loading-title").innerText = ("Caricamento completato!");
			clearInterval(load);
		}
	}, ogniTot);
})



// Il titolo di questa sezione (Loading...)
const title = document.getElementById("loading-title");


/************************ CRONOMETRO ****************************/

// Lo <span> della pagina in cui scrivere il tempo
const tempoAttuale = document.getElementById("cronometro")



// I tre bottoni del cronometro

//play button
const btnPlay = document.getElementById("play-btn");
let tempoIniziale = 1;
let avvia;

btnPlay.addEventListener("click", function () {
	btnPlay.disabled = true;
	btnReset.disabled = false;
	btnStop.disabled = false;

	avvia = setInterval(function conta() {
		if (tempoIniziale < 10) {
			document.getElementById("cronometro").innerText = tempoIniziale;
			tempoIniziale++;
		} else {
			document.getElementById("cronometro").innerText = (`Per caricare ci sono voluti ${tempoIniziale} secondi`);
		}
	}, 1000);

})

//stop button
const btnStop = document.getElementById("stop-btn");

btnStop.addEventListener("click", function fermo() {

	clearInterval(avvia);
	clearInterval(load);
	btnPlay.disabled = false;
	btnStop.disabled = true;
	btnReset.disabled = false;
})


//reset button
const btnReset = document.getElementById("reset-btn");

btnReset.addEventListener("click", function resettare() {

	clearInterval(avvia);
	clearInterval(load);
	tempoIniziale = 1;
	incremento = 0;
	btnPlay.disabled = false;
	btnReset.disabled = true;
	btnStop.disabled = true;
})


//Gestisco gli eventi
btnPlay.addEventListener("click", function () {
	console.log("Premuto Play!");
});

btnStop.addEventListener("click", function () {
	console.log("Premuto Stop!");
});

btnReset.addEventListener("click", function () {
	console.log("Premuto Reset!");
});