function reajustar(){
    let preco = Number(document.getElementById('preco').value);
    let resultado = document.getElementById('resultado');
    let desconto = 0;

    if(preco > 2000){
        desconto = preco * 10/100;
    } 

    let precoComDesconto = preco + desconto;

    resultado.innerHTML = `
    Desconto de R$ ${desconto.toFixed(2)} <br>
    Preco final R$ ${precoComDesconto.toFixed(2)}`;
}

function adicionar(){
    let valor = Number(document.getElementById('valor').value);
    let resultado = document.getElementById('resultado');
    let frete = 0;

    if(valor >= 150){
        frete = 0;
    } else{
        frete = 20;
    }

    let precoComFrete = valor + frete;

    resultado.innerHTML = `
    Frete de R$ ${frete.toFixed(2)} <br>
    Preco final R$ ${precoComFrete.toFixed(2)}`;
}

function reajustar2(){
    let preco = Number(document.getElementById('preco').value);
    let resultado = document.getElementById('resultado');
    let desconto = 0;

    if(preco > 200){
        desconto = preco * 5/100;
    } 

    let precoComDesconto = preco - desconto;

    resultado.innerHTML = `
    Desconto de R$ ${desconto.toFixed(2)} <br>
    Preco final R$ ${precoComDesconto.toFixed(2)}`;
}

function reajustar3(){
    let preco = Number(document.getElementById('preco').value);
    let resultado = document.getElementById('resultado');
    let taxa = 0;

    if(preco > 100){
        taxa = preco * 10/100;
    } 

    let precoComTaxa = preco + taxa;

    resultado.innerHTML = `
    Taxa de R$ ${taxa.toFixed(2)} <br>
    Preco final R$ ${precoComTaxa.toFixed(2)}`;
}

function reajustar4(){
    let mensalidade = Number(document.getElementById('mensalidade').value);
    let dias = Number(document.getElementById('dias').value);
    let multa = 0;

    if(dias > 0){
        multa = mensalidade * 2/100;
    } 

    let precoComMulta = mensalidade + multa;

    resultado.innerHTML = `
    Multa de R$ ${multa.toFixed(2)} <br>
    Preco final R$ ${precoComMulta.toFixed(2)}`;
}

function reajustar5(){
    let compra = Number(document.getElementById('compra').value);
    let resultado = document.getElementById('resultado');
    let cashback = 0;

    if(compra > 300){
        cashback = compra * 5/100;
    } 

    let compraComCashback = compra - cashback;

    resultado.innerHTML = `
    Cashback de R$ ${cashback.toFixed(2)} <br>
    Preco final R$ ${compraComCashback.toFixed(2)}`;
}