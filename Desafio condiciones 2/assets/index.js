
const input1 = document.getElementById('input1');
const input2 = document.getElementById('input2');
const input3 = document.getElementById('input3');
const botonVerificar = document.getElementById('verificar-btn');
const parrafoResultado = document.getElementById('resultado');

botonVerificar.addEventListener('click', () => {
  
    const cantidad1 = Number(input1.value);
    const cantidad2 = Number(input2.value);
    const cantidad3 = Number(input3.value);

    const totalStickers = cantidad1 + cantidad2 + cantidad3;

    if (totalStickers <= 10) {
        parrafoResultado.textContent = `Llevas ${totalStickers} stickers`;
    } else {
        parrafoResultado.textContent = "Llevas demasiados stickers";
    }
});