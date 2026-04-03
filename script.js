function calcularJuros() {
  var capitalTexto = document.getElementById("valorInicial").value;
  var taxaTexto    = document.getElementById("taxaJuros").value;
  var mesesTexto   = document.getElementById("meses").value;

  var capital = Number(capitalTexto);
  var taxa    = Number(taxaTexto);
  var meses   = Number(mesesTexto);

  if (capitalTexto === "" || taxaTexto === "" || mesesTexto === "") {
    alert("Por favor, preencha todos os campos!");
    return;
  }

  if (capital <= 0) {
    alert("O valor inicial deve ser maior que zero!");
    return;
  }

  if (taxa < 0) {
    alert("A taxa de juros não pode ser negativa!");
    return;
  }

  if (meses <= 0 || !Number.isInteger(meses)) {
    alert("A quantidade de meses deve ser um número inteiro maior que zero!");
    return;
  }

  var taxaDecimal = taxa / 100;

  var juros = capital * taxaDecimal * meses;

  var montante = capital + juros;

  var opcoesMoeda = {
    style: "currency",
    currency: "BRL"
  };

  var capitalFormatado  = capital.toLocaleString("pt-BR", opcoesMoeda);
  var jurosFormatado    = juros.toLocaleString("pt-BR", opcoesMoeda);
  var montanteFormatado = montante.toLocaleString("pt-BR", opcoesMoeda);

  document.getElementById("exibirCapital").innerHTML  = capitalFormatado;
  document.getElementById("exibirJuros").innerHTML    = jurosFormatado;
  document.getElementById("exibirMontante").innerHTML = montanteFormatado;

  var cardResultado = document.getElementById("resultado");
  cardResultado.classList.add("visivel");
}
