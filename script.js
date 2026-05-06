let num
let quantidade = -1
let soma = 0
let media

while(num !=0){
    num = Number(prompt("Digite um numero (0 para sair)"));
    soma = soma + num
    quantidade ++
    media = soma/quantidade
}
alert(`A soma dos numeros é: ${soma}, a média dos números é: ${media} e a quantidade de números digitados é: ${quantidade}`)
