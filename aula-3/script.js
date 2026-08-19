let valorUnidade = 45;
let qtdPizzas = 2;

let totalConta = valorUnidade * qtdPizzas;

console.log(`Valor do pedido: R$ ${totalConta}`);
console.log(`Se rachar com um amigo (metade): R$ ${totalConta / 2}`);
console.log(`Se pedir o dobro de pizzas: R$ ${totalConta * 2}`);

let possuiDesconto = true;
let possuiBordaGratis = false;

if (possuiDesconto && possuiBordaGratis) {
    console.log("Combo completo: Você ganhou desconto E borda recheada grátis!");
} else if (possuiDesconto) {
    console.log("Benefício aplicado: Desconto de 10%!");
} else if (possuiBordaGratis) {
    console.log("Benefício aplicado: Borda recheada grátis!");
} else {
    console.log("Nenhum benefício aplicado nesta compra.");
}