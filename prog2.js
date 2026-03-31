var numero=15;

for(i=0;i<numero;i++){
    if(i % 2 !== 0){

        //Numeros Pares
        document.writeln('<span style="color: red;">Valor Atual ' + i + '</span><br>');
    }else{

        //Numeros ímpares
        document.writeln('<span style="color: blue;">Valor Atual ' + i + '</span><br>');
    }
}
