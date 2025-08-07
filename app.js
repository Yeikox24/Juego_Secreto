let numeroSecreto=1;
 let contador = 1;
 let listaNumerosSorteados = [];


function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento() {
   console.log(contador);
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `🎉 ¡Acertaste el número secreto!, has intentado ${contador} ${(contador === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acertó
         if (numeroDeUsuario>= numeroSecreto) {
        asignarTextoElemento('p', 'El numero secreto es menor.');
    } else {
        asignarTextoElemento('p', 'El numero secreto es mayor.');
    }
        contador++;
    }
    limpiarcaja();
}
function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', 'Indica un número del 1 al 10');
    numeroSecreto = generarNumeroSecreto();
    contador = 1;
    document.getElementById('reiniciar').setAttribute('disabled','true');

}

function limpiarcaja() {
     document.querySelector('#valorUsuario').value= '';
    
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * 10) + 1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    if(listaNumerosSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto(); 

    }else{
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
}
function reiniciarJuego() {
    //Limpiar caja
    //Indicar caja 
    //Generar número aleatorio
    limpiarcaja();
    condicionesIniciales();

}


