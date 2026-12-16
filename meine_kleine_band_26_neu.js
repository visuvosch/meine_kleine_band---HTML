

// 1. Der zentrale Player
let audio_player = document.getElementById("audio_player_kleineBand");//html audio element

// 2. Die Hilfsfunktion, die das Abspielen steuert
function spieleSong(dateipfad) {
  // console.log("Spiele Song: " + dateipfad);
  // Falls bereits ein Song läuft, stoppen zuerst
  if (audio_player) {
    audio_player.pause();
  }
  
     // Neuen Song laden und abspielen
        audio_player.src = dateipfad;
        audio_player.play();
}

// 3. Buttons über ihre ID ansprechen und Pfad übergeben
document.getElementById("1").addEventListener("click", () => {
  spieleSong("meine_kleine_band_audiodateien/1_Stadtgeflüster.mp3");
});

document.getElementById("2").addEventListener("click", () => {
  spieleSong("meine_kleine_band_audiodateien/2_Sonne.mp3");
});

document.getElementById("3").addEventListener("click", () => {
  spieleSong("meine_kleine_band_audiodateien/3_Elegie.mp3");
}); 

document.getElementById("4").addEventListener("click", () => {
  spieleSong("meine_kleine_band_audiodateien/4_Die_Band.mp3");
});

document.getElementById("5").addEventListener("click", () => {
  spieleSong("meine_kleine_band_audiodateien/5_20Jahre_danach.mp3");
});
document.getElementById("6").addEventListener("click", () => {
  spieleSong("meine_kleine_band_audiodateien/6_Schäfer.mp3");
});

document.getElementById("8").addEventListener("click", () => {
  spieleSong("meine_kleine_band_audiodateien/8_Ibiza.mp3");
});

document.getElementById("9").addEventListener("click", () => {
  spieleSong("meine_kleine_band_audiodateien/9_Virendämmerung.mp3");
});

document.getElementById("10").addEventListener("click", () => {
  spieleSong("meine_kleine_band_audiodateien/10_Abschied.mp3");
});

document.getElementById("11").addEventListener("click", () => {
  spieleSong("meine_kleine_band_audiodateien/11_Nimms_leicht.mp3");
});


document.getElementById("12").addEventListener("click", () => {
  spieleSong("meine_kleine_band_audiodateien/12_Tanz_herum.mp3");
});

document.getElementById("13").addEventListener("click", () => {
  spieleSong("meine_kleine_band_audiodateien/13_Gute_alte_Zeit.mp3");
});
document.getElementById("14").addEventListener("click", () => {
  spieleSong("meine_kleine_band_audiodateien/14_Piano_Ruhe.mp3");
});