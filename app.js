// Pedra, papel y tijera

let min = 1
let max = 3
//veces que gano el usuario y las del pc
let resultado1 = 0
let resultado2 = 0
//Darle las opciones al usuario
//crear el numero aleatorio del pc
let contador = 5

function JuegoPiedraPapelTijera(){
    
    // aqui vamos a crear el combate de 5 veces
    for(let i = 0; i < contador ; i++){
        let opcioneUsuario = parseInt(prompt('Escoje: 1. Piedra, 2. Papel, 3. Tijera '))
        let opcionPc = Math.floor(Math.random() * (max - min + 1) ) + min
        //crear las condicinales de cada evento
       
        //Empate
        if((opcioneUsuario == 1 && opcionPc ==  1 )|| (opcioneUsuario == 2 && opcionPc == 2 )||( opcioneUsuario == 3 && opcionPc ==  3 )){
            alert('Es un empate')
          
            //gana juegador
        }else if((opcioneUsuario == 1 && opcionPc ==  3 )||( opcioneUsuario == 2 && opcionPc == 1) ||(opcioneUsuario == 3 && opcionPc ==  2)){
            alert('El usuario gana')
            resultado1 +=  1
            // gana el pc
        }else if((opcioneUsuario == 1 && opcionPc ==  2 )||( opcioneUsuario == 3 && opcionPc ==  1 )||(opcioneUsuario == 2 && opcionPc == 3)){
    
            alert('gana el pc')
            resultado2 +=  1
        }
    
    }
}
JuegoPiedraPapelTijera()

if(resultado1 > resultado2){
    alert(`El usuario a ganado con: ${resultado1} intentos ganados`)
}
else if(resultado2 > resultado1){
    alert(`El pc a ganado con: ${resultado2} intentos ganados`)
}else{
    alert(`Es un empate`)
}




