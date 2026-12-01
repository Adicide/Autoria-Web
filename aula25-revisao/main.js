function bodyclick() {
    console.log("CLICOU NO BODY");
}
document.body.addEventListener("click", bodyclick);

function eventoScroll() {
    console.log("scroll ativado!")
}
window.addEventListener("scroll", eventoScroll);
// o evento de 'scroll' só funciona quando tiver barra de rolagem 

function eventoMouseMove(event) {
    const x = event.clientX;
    const y = event.clientY;
    console.log("MOUSE MOVE " + x + " - " + y);
}
window.addEventListener("mousemove", eventoMouseMove);

const input = document.querySelector("#email");
function eventoKeyDown(e) {
    console.log("evento onkeydown: " + e.key);
}
input.addEventListener("keydown", eventoKeyDown);