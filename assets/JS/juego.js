/**
 * C = clubs (treboles)
 * D = diamons (diamantes)
 * H = hearts (corazones)
 * S = Spades (espadas)
 */

let deck = [];
const tipos = ['C','D','H', 'S'];
const especiales = ['A','J','Q','K']


//creacion del deck
const crearDeck = () =>{

    for(let i = 2; i<=10; i++){
        for(let tipo of tipos){
            deck.push(i + tipo); //se almacenan en el arreglo deck
        }
    }

    for (let tipo of tipos){
        for(let esp of especiales){
            deck.push(esp + tipo)
        }
    }

   
    deck = _.shuffle(deck);
    console.log(deck);
    return deck;
}

crearDeck();

//esta funcion permite pedir carta

const pedirCarta = () => {

if (deck.length === 0) {
    throw ("Deck Vacio");
    
}

const carta = deck.pop(); //pop: metodo que toma el ultimo elemento de un arreglo y lo devuelve
console.log(deck);
console.log(carta);

return carta; // para que se pueda utilizar fuera de la funcion

}

//pedirCarta();

const valorCarta = (carta) => {
    const valor = carta.substring(0, carta.length -1); //substring con esto se toma el primer valor, los que siguen, y se eliminar el ultimo que seria una letra
    // if( isNaN(valor) ){
    //    puntos = (valor === 'A')?11:10;
    // }else{
    //     puntos = valor * 1;
    // }
    // console.log(puntos);

    return (isNaN(valor)) ? 
        (valor === 'A') ? 11: 10
        :valor *1;  //se multiplica por uno para retornarlo como su version numerica

}

const valor = valorCarta(pedirCarta());
console.log({valor});


