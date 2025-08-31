const miImagen = document.getElementById('mi-imagen');

let tieneBorde = false;

miImagen.addEventListener('click', () => {

    if (!tieneBorde) {
        miImagen.style.border = '2px solid red';
        tieneBorde = true;
    } else {
        miImagen.style.border = 'none';
        tieneBorde = false;
    }
});