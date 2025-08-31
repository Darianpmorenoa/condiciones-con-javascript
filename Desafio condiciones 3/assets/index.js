// Obtenemos los elementos del DOM
const select1 = document.getElementById('select1');
const select2 = document.getElementById('select2');
const select3 = document.getElementById('select3');
const botonIngresar = document.getElementById('ingresar-btn');
const parrafoResultado = document.getElementById('resultado');

// Añadimos un "escuchador de eventos" al botón
botonIngresar.addEventListener('click', () => {
    // Obtenemos los valores seleccionados en cada select
    const valor1 = select1.value;
    const valor2 = select2.value;
    const valor3 = select3.value;

    // Concatenamos los valores para formar la clave
    const passwordIngresado = valor1 + valor2 + valor3;

    // Verificamos la clave ingresada y actualizamos el párrafo
    if (passwordIngresado === '911') {
        parrafoResultado.textContent = "password 1 correcto";
        parrafoResultado.style.color = "green";
    } else if (passwordIngresado === '714') {
        parrafoResultado.textContent = "password 2 es correcto";
        parrafoResultado.style.color = "green";
    } else {
        parrafoResultado.textContent = "password incorrecto";
        parrafoResultado.style.color = "red";
    }
});