let navi = document.querySelector('nav');
let h3 = document.querySelector('h3');
let check = 0
h3.addEventListener('click',function(){
    h3.innerHTML='hello';
    if(check==0){
        h3.innerHTML='hello';
        check=1;
    }else{
        h3.innerHTML='0';
        check=0;
    }
})
