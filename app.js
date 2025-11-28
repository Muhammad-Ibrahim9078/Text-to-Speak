let text = document.getElementById('text');


function SpeakBtn(){
    let uttrance = new SpeechSynthesisUtterance(text.value);
    speechSynthesis.speak(uttrance)
}
