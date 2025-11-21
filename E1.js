function custom() {
    // podemos incluir más código aquí si queremos
    console.log("este mensaje proviene de script.js");
}

function Alerta(){
    alert("Your cart is empty");
    console.log("se cerro la sesion");
}
function eliminar() {
    var mensaje = document.getElementById('message');
    mensaje.remove();
}

function mouse_dentro(elemento_imagen){
    elemento_imagen.src="images/assets/succulents-2.jpg";
}

function mouse_fuera(elemento_imagen){
    elemento_imagen.src="images/assets/succulents-1.jpg";
}