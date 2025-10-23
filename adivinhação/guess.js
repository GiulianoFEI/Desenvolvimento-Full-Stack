function adivinhar(){
    var numero = Math.floor(Math.random() * 100);
    document.getElementById("resp").innerHTML = numero; 
    var num1 = parseInt(document.getElementById("escolha").value);
    comparar(num1,numero);
    }
    function comparar(valor1, valor2){
        if (valor1 == valor2){
            window.alert("Parabéns! Você acertou o número!");
            document.getElementById("body").style.setProperty("background-color", "#6a994e");
        }
        else{
            window.alert("Puts, não foi dessa vez! Mais sorte na próxima!");
            document.getElementById("body").style.setProperty("background-color", "#e5383b");
        }
    }