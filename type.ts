
// Tipos primitivos

const TiposPrimitivos = function () {

    // Quando não declaramos nada, por padão é any.
    // então o tipo anne aceita qualquer tipo 
    let username
    username = "Anne"
    username = 12
    username = false

    // Quando declaramos que a variavel é String ela apenas aceita Textos.
    let user: String
    user = "Anne"

    // Quando declaramos que a variavel é Number ela apenas aceita Numeros (Pode ser numeros fracionados ".").
    let quantility: number
    quantility = 34.5

    // Qunando declaramos que a variavel é Boolean ela apenas aceita verdadeiro ou falso.
    let isloading: boolean
    isloading = true
    isloading = false
    console.log(user)
}


const TipagemArrays = function () {
    // Tipos explicitos ou Anotação de tipos
    let names: String[] = ["Anne", "Israel"]
    let tel: number[] = [1,2,4,5,6]

    // inferencia de tipos (Se caso o tipo não for definido ele automaticamente ja define o type) 
    let message =  "Boa noite andre " 
   
}

