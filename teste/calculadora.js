// Testes unitários da Calculadora 3D (FDM)
// Executar: node teste\calculadora.js
// Sem dependências de npm.

(function(){
  // Cópia exata da função pura de cálculo do arquivo HTML.
  function calcularCusto(dados){
    const precoRolo = parseFloat(dados.precoRolo) || 0;
    const pesoRolo = parseFloat(dados.pesoRolo) || 0;
    const pesoPeca = parseFloat(dados.pesoPeca) || 0;
    const fatorPerda = (parseFloat(dados.fatorPerda) || 0) / 100;
    const tempoH = parseFloat(dados.tempoH) || 0;
    const potencia = parseFloat(dados.potencia) || 0;
    const tarifa = parseFloat(dados.tarifa) || 0;
    const desgasteH = parseFloat(dados.desgasteH) || 0;
    const maoObraMin = parseFloat(dados.maoObraMin) || 0;
    const valorHora = parseFloat(dados.valorHora) || 0;
    const taxaFalha = parseFloat(dados.taxaFalha) || 0;
    const extras = parseFloat(dados.extras) || 0;
    const percentual = parseFloat(dados.percentual) || 0;
    const taxaImposto = parseFloat(dados.taxaImposto) || 0;
    const modo = dados.modo || 'markup';

    const precoKg = pesoRolo > 0 ? precoRolo / (pesoRolo / 1000) : 0;
    const material = (pesoPeca / 1000) * precoKg * (1 + fatorPerda);
    const energia = (potencia / 1000) * tempoH * tarifa;
    const maquina = desgasteH * tempoH;
    const maoObra = (maoObraMin / 60) * valorHora;
    const subtotal = material + energia + maquina + maoObra + extras;
    const custoComFalha = taxaFalha >= 100 ? Infinity : subtotal / (1 - taxaFalha / 100);
    let preco;
    if (modo === 'margem') {
      preco = percentual >= 100 ? Infinity : custoComFalha / (1 - percentual / 100);
    } else {
      preco = custoComFalha * (1 + percentual / 100);
    }
    const precoImposto = preco * (1 + taxaImposto / 100);
    return { material, energia, maquina, maoObra, extras, subtotal, custoComFalha, preco, precoImposto };
  }

  let falhas = 0;
  function assert(condicao, mensagem){
    if (!condicao){
      console.error('FALHA: ' + mensagem);
      falhas++;
    } else {
      console.log('OK:    ' + mensagem);
    }
  }
  function arred(v){ return Math.round(v * 100) / 100; }

  const base = {
    precoRolo:0, pesoRolo:1000, pesoPeca:0, fatorPerda:0,
    tempoH:0, potencia:0, tarifa:0, desgasteH:0, maoObraMin:0, valorHora:0,
    taxaFalha:0, extras:0, percentual:0, taxaImposto:0, modo:'markup'
  };

  // 1. Material: rolo R$100/kg, peça 80 g -> R$8,00
  const mat = Object.assign({}, base, { precoRolo:100, pesoRolo:1000, pesoPeca:80, fatorPerda:0 });
  let r = calcularCusto(mat);
  assert(arred(r.material) === 8, 'Material: R$100/kg e 80g -> R$8,00 (obteve R$' + r.material.toFixed(2) + ')');

  // 2. Energia: 150 W x 3 h x R$0,50/kWh -> R$0,225
  const ene = Object.assign({}, base, { tempoH:3, potencia:150, tarifa:0.50 });
  r = calcularCusto(ene);
  assert(Math.round(r.energia * 1000) / 1000 === 0.225, 'Energia: 150W x 3h x 0,50 -> R$0,225 (obteve R$' + r.energia.toFixed(3) + ')');

  // 3. Falhas: taxa 10% sobre custo sem falhas R$9,00 -> R$10,00
  const falha = Object.assign({}, base, { extras:9, taxaFalha:10 });
  r = calcularCusto(falha);
  assert(arred(r.custoComFalha) === 10, 'Falha: 10% sobre R$9,00 -> R$10,00 (obteve R$' + r.custoComFalha.toFixed(2) + ')');

  // 4. Preço de venda: custo R$30, markup 100% -> R$60 (margem 50%)
  const c30 = Object.assign({}, base, { extras:30, percentual:100 });
  r = calcularCusto(c30);
  assert(arred(r.preco) === 60, 'Markup: R$30 + 100% -> R$60,00 (obteve R$' + r.preco.toFixed(2) + ')');

  // 5. Margem 20% sobre o preço: custo R$30 -> R$37,50
  const mg20 = Object.assign({}, c30, { modo:'margem', percentual:20 });
  r = calcularCusto(mg20);
  assert(arred(r.preco) === 37.5, 'Margem: R$30 / (1-0,2) -> R$37,50 (obteve R$' + r.preco.toFixed(2) + ')');

  // 6. Imposto: preço R$60 com taxa 10% -> R$66
  const imp = Object.assign({}, c30, { taxaImposto:10 });
  r = calcularCusto(imp);
  assert(arred(r.precoImposto) === 66, 'Imposto: R$60 + 10% -> R$66,00 (obteve R$' + r.precoImposto.toFixed(2) + ')');

  // 7. Taxa de falha 100% -> invalido (Infinity)
  r = calcularCusto(Object.assign({}, base, { extras:9, taxaFalha:100 }));
  assert(!isFinite(r.custoComFalha), 'Falha 100% -> custo invalido (Infinity)');

  // 8. Margem 100% -> invalido (Infinity)
  r = calcularCusto(Object.assign({}, c30, { modo:'margem', percentual:100 }));
  assert(!isFinite(r.preco), 'Margem 100% -> preco invalido (Infinity)');

  // 9. Valores nao numericos / vazios nao quebram (tratados como 0)
  const estranho = Object.assign({}, base, { precoRolo:NaN, pesoRolo:null, pesoPeca:undefined, fatorPerda:'abc' });
  r = calcularCusto(estranho);
  assert(isFinite(r.material) && isFinite(r.energia) && isFinite(r.preco), 'Entradas nao numericas nao quebram o calculo');

  console.log('\n' + (falhas === 0 ? 'Todos os testes passaram.' : falhas + ' teste(s) falharam.'));
  process.exitCode = falhas === 0 ? 0 : 1;
})();
