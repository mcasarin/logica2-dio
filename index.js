ranking(100,20)

// Funções
function validWinLoses(valueVic, valueLoss) {
    let valid = valueVic - valueLoss
    return valid
}
function validRanking(saldo) {
    if (saldo <= 10){
        return "Ferro";
    } else if (saldo >= 11 && saldo <= 20){
        return "Bronze";
    } else if (saldo >= 21 && saldo <= 50){
        return "Prata";
    } else if (saldo >= 51 && saldo <= 80){
        return "Ouro";
    } else if (saldo >= 81 && saldo <= 90){
        return "Diamante";
    } else if (saldo >= 91 && saldo <= 100){
        return "Lendário";
    } else if (saldo >= 101){
        return "Imortal";
    } else {
        return "não consegui calcular esse item!"
    }
}

function ranking(userInputWin, userInputLoss) {
    let saldo = validWinLoses(userInputWin, userInputLoss)
    let ranking = validRanking(saldo)
    let txtPlayer = "O herói tem saldo de "
    let txtRanking = " está no nível de "
    console.log("Verificando saldo de vitórias e derrotas do jogador:");
    console.log(txtPlayer + saldo + txtRanking + ranking);
}