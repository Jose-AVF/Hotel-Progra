const siguienteP = () =>
{
    let paso1 = document.getElementById("paso1");
    let paso2 = document.getElementById("paso2");
    let paso3 = document.getElementById("paso3");
    let Siguiente = document.getElementById("botonSiguiente");
    let Confirmar = document.getElementById("botonConfirmar");


    if (paso1.hidden == false)
    {

        if (validacion(["nombre", "correo", "numero"]) == false)
        {
            return; /* Detiene la ejecucion de la funcion */
        }

        paso1.hidden = true;
        paso2.hidden = false;
    }
    else if (paso2.hidden == false)
    {
        let huespedes = document.getElementById("cantidadHuespedes").value;
        let habitacionRecomendada = "";

        if (validacion(["fechaEntrada", "fechaSalida", "cantidadHuespedes"]) == false)
        {
            return; /* Detiene la ejecucion de la funcion */
        }

        switch(huespedes)
        {
            case "1":
                habitacionRecomendada = "Habitacion Estandar";
                break;
            case "2":
                habitacionRecomendada = "Habitacion Suite";
                break;
            case "3":
                habitacionRecomendada = "Habitacion Familiar";
                break;
            case "4":
                habitacionRecomendada = "Habitacion Familiar";
                break;
        }

        paso2.hidden = true;
        paso3.hidden = false;

        Siguiente.hidden = true;
        Confirmar.hidden = false;


        // informacion del usuario
        document.getElementById("datosNombre").innerText = 
        document.getElementById("nombre").value;

        document.getElementById("datosCorreo").innerText = 
        document.getElementById("correo").value;

        document.getElementById("datosTelefono").innerText = 
        document.getElementById("numero").value;

        // informacion de la reserva
        document.getElementById("datosEntrada").innerText = 
        document.getElementById("fechaEntrada").value;

        document.getElementById("datosSalida").innerText = 
        document.getElementById("fechaSalida").value;

        document.getElementById("datosHuespedes").innerText = 
        document.getElementById("cantidadHuespedes").value;

        document.getElementById("datosHabitacion").innerText = habitacionRecomendada;

        


    }
}

const cancelacion = () =>
{
    let confirmacion = document.getElementById("confirmarCancelacion");

    confirmacion.hidden = false;
}

const ocultarCancelacion = () =>
{
    let confirmacion = document.getElementById("confirmarCancelacion");

    confirmacion.hidden = true;
}

const mostrarE = () =>
{
    let ventana = document.getElementById("ventanaE");

    ventana.style.position = "fixed"; /* fija el elemento permitiendonos usarlo de referencia para la crear la capa que va a cubrir toda la ventana */
    ventana.style.top = "0";
    ventana.style.left = "0";
    ventana.style.width = "100%";
    ventana.style.height = "100%";
    ventana.style.backgroundColor = "gray";
    ventana.style.zIndex = "2000";

    ventana.hidden = false;

}

const ocultarE = () =>
{
    let ventana = document.getElementById("ventanaE");

    ventana.hidden = true;
}

const regresarInicio = () =>
{
    window.location.href = "index.html";
}



const validacion = (campos) =>
{
    for (let i = 0; i < campos.length; i++)
    {
        let campo = document.getElementById(campos[i]);

        if (campo.value.trim() === "")
        {
            mostrarE();
            return false; /* indica una validacion erronea e inmediatamente detiene el codigo */
        }
    }
    return true; /* indica una validacion exitosa, permitiendo asi el avance del codigo */
}

const confirmarReserva = () =>
{
    let div1 = document.getElementById("ventanaDeGracias");
    let div2 = document.getElementById("contenidoFinal");

    /* Pantalla Transparente */
    div1.style.position = "fixed"; /* fija el elemento permitiendonos usarlo de referencia para la crear la capa que va a cubrir toda la ventana */
    div1.style.top = "0";
    div1.style.left = "0";
    div1.style.width = "100%";
    div1.style.height = "100%";
    div1.style.backgroundColor = "rgba(0, 0, 0, 0.42)";
    div1.style.zIndex = "2010";

    /* Cuadro en blanco */
    div2.style.width = "100%";
    div2.style.padding = "50px"


    div1.hidden = false;

}