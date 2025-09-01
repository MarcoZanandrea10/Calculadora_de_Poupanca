// calculadora básica
let display = document.getElementById('display_calc');
let expressao = '';

window.setNumero = function(valor) {
    expressao += valor;
    display.value = expressao;
};

window.setIgual = function() {
    try {
        let resultado = eval(expressao.replace(/,/g, '.')); // para nao dar erro com , e .
        display.value = resultado;
        expressao = resultado.toString();
    } catch (e) {
        display.value = 'Erro';
        expressao = '';
    }
};

window.setLimpar = function() {
    expressao = '';
    display.value = '';
};

// planejador financeiro
const form = document.querySelector('form');
const tabela = document.getElementById('tabela').querySelector('tbody');
const summary = document.getElementById('titulos_resultados');
const btnLimparPlanejador = document.getElementById('limpar_planejador');

let resumo = document.getElementById('resumo_planejador');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    // pegando os valores
    const objetivo = parseFloat(document.getElementById('objetivo').value.replace(/\./g, '').replace(',', '.'));
    const inicial = parseFloat(document.getElementById('inicial').value.replace(/\./g, '').replace(',', '.'));
    const deposito = parseFloat(document.getElementById('deposito').value.replace(/\./g, '').replace(',', '.'));
    const juros = parseFloat(document.getElementById('juros').value.replace(',', '.')) / 100;
    const meses = parseInt(document.getElementById('meses').value);

    if (isNaN(objetivo) || isNaN(inicial) || isNaN(deposito) || isNaN(juros) || isNaN(meses)) {
        alert('Preencha todos os campos corretamente!');
        return;
    }

    tabela.innerHTML = '';  // limpar tabela

    let saldo = inicial;
    let atingiuNoMes = null;

    for (let mes = 1; mes <= meses; mes++) {
        let saldoInicial = saldo;
        let jurosMes = saldoInicial * juros;
        saldo += jurosMes + deposito;

        let tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${mes}</td>
            <td>R$ ${saldoInicial.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</td>
            <td>R$ ${jurosMes.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</td>
            <td>R$ ${deposito.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</td>
            <td>R$ ${saldo.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</td>
        `;
        tabela.appendChild(tr);

        if (atingiuNoMes === null && saldo >= objetivo) {
            atingiuNoMes = mes;
        }
    }

    summary.hidden = false;
    
    // mensagem do objetivo
    const fmtBRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
    if (inicial >= objetivo) {
        resumo.className = 'msg ok';
        resumo.textContent = `Objetivo já alcançado no início (saldo inicial: ${fmtBRL.format(inicial)}).`;
    } else if (atingiuNoMes !== null) {
        resumo.className = 'msg ok';
        resumo.textContent = ` Você alcança ${fmtBRL.format(objetivo)} no mês ${atingiuNoMes}. Saldo: ${fmtBRL.format(saldo)}.`;
    } else {
        const falta = Math.max(0, objetivo - saldo);
        resumo.className = 'msg error';
        resumo.textContent = `Ainda não alcançou o objetivo. Falta ${fmtBRL.format(falta)}. Saldo: ${fmtBRL.format(saldo)}.`;
    }
});

btnLimparPlanejador.addEventListener('click', function() {
    form.reset();
    tabela.innerHTML = '';
    summary.hidden = true;
    resumo.textContent = '';
});