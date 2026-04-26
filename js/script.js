function calcularPreco() {
    let alcool = document.getElementById("alcool").value.replace(",", ".");
    let gasolina = document.getElementById("gasolina").value.replace(",", ".");

    if (alcool != "") {
        if (gasolina != "") {

            /*Calcular se é melhor usar álcool ou gasolina
              * se valorAlcool / valorGasolina >= 0.7 é melhor utilizar Gasolina
              * senão é melhor utilizar álcool
            */
            if (alcool / gasolina >= 0.7) {
                document.getElementById("resultado").innerHTML = "Melhor utilizar Gasolina";
            } else {
                document.getElementById("resultado").innerHTML = "Melhor utilizar Álcool";
            }

        } else {
            alert("❌ Preencha o preço da Gasolina")
        }
    } else {
        alert("❌ Preencha o preço do Álcool")
    }

}