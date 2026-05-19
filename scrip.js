function mostrarMensaje(){
    alert("Bienvenida a Belleza Glow ✨");
}

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const mensaje = document.getElementById("mensaje").value;

    if(nombre === "" || correo === "" || mensaje === ""){
        alert("Por favor completa todos los campos");
    }else{
        alert("Formulario enviado correctamente 💖");
    }
});

const arriba = document.getElementById("arriba");

arriba.addEventListener("click", ()=>{
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});