// array de cores
let cores = ["vermelho", "azul", "verde"];


function adicionarCor() {

    // Aqui cria uma variavel cor, o comando salva a cor que o usuario colocar na "novacor" no html.
    const cor = document.getElementById("novaCor").value;

    // se tiver um cor, então if é true, ele vai usar "cores.push(cor)", pra adicionar no array.
    if (cor) {
        cores.push(cor);
        console.log("Array atualizado:", cores);
    }
}

function alterarCor() {

    // Aqui cria uma variavel cor, o comando salva a cor que o usuario colocar na "indicecor , corAlterada" no html.
    const indice = document.getElementById("indiceCor").value;
    const novaCor = document.getElementById("corAlterada").value;


    // Aqui if, está chamando o array com os indice "posicões" e faz comando de verificar se tem cor no indice se sim o usuario adiciona uma "novaCor" pra substituir no array
    if (cores[indice] !== undefined && novaCor) {
       
        // se tiver ele altera a cor na posição do indice.
        cores[indice] = novaCor;
        console.log("Array atualizado:", cores);
    }
}
