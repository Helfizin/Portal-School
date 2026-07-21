const btnLigar= document.getElementById("btnLigar");

const LoginBox= document.getElementById("LoginBox");


btnLigar.addEventListener("click",

    function () {
        LoginBox.classList.toggle("ativo");
}
);

const btnMais = document.getElementById("btnMais");

let escala =1;
let direcao =1;
function animar(){

     escala += 0.002 * direcao;

     if(escala >= 1.2){
        direcao= -1;
     }

     if(escala <= 1){
        direcao= 1;
     }

     btnMais.style.transform =`scale(${escala})`;

     requestAnimationFrame (animar);
}

animar();

