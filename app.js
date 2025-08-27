// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];


function agregarAmigo ()  {

//  1. Capturar el valor del input //
    
      let nombre = document.getElementById ("amigo").value;

     //2. Validacion de entrada , si  esta vacio o no//
     

    
       if  (nombre === "") {

        alert ("Por favor, inserte un nombre.")

     }  
       
     // 3. Despues de validar el valor , se agrega al array osea en la lista//
       else  {

         amigos.push (nombre);
         
     }
 
    // 4. Aqui se limpia el input
     
    document.getElementById ("amigo").value = "";

  // Aquí se llama a la función para actualizar la lista en pantalla, mostrando los nombres de los amigos agregados al array.  // 
  
    actualizarListaAmigos ();

    console.log(amigos);
   
}



function actualizarListaAmigos (){

  //  1. Capturar el valor del input //

    let lista = document.querySelector ("#listaAmigos");

    // 2 Aqui se limpia la lista existente para que no haya duplicados al actualizar   //
    lista.innerHTML = ""

    // 3. recorrer el arreglo amigos y crea elementos de lista en otras palabras agregan los nombres a la lista //
    for ( let i = 0; i < amigos.length; i++) { 
    
    let item = document.createElement("li"); 
   item.textContent = amigos[i];     
   
   // 4.Agregar elementos a la lista     //  
   lista.appendChild(item);                
}


    
  }

  function sortearAmigo() {
    // 1. Validar que haya amigos
    if (amigos.length === 0) {
        alert("No hay amigos para sortear.");
        return;
    }

    // 2. Generar índice aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // 3. Obtener nombre
    let amigoSorteado = amigos[indiceAleatorio];

    // 4. Mostrar resultado
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "El amigo secreto es: " + amigoSorteado;
}