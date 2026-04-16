const ainput=document.getElementById('a');
const binput=document.getElementById('b');
const resultEl=
document.getElementById('result');

function parseinput() {
    const a= Number(ainput.value);
    const b= Number(binput.value);
    return {a,b};
}

function show(text) {
    resultEl.textContent=text;
}

function calculate(op) {
    const {a,b}= parseinput();

    if(Number.isNaN(a)||Number.isNaN(b)){
        show('Please enter valid numbers');
        return;
    }

    let res;
    switch(op){
        case'+':res=a+b;break;
        case'-':res=a-b;break;
        case'*':res=a*b;break;
        case'/':
         if(b === 0) { show('Error: Division by Zero');
        return;}
        res =a/b; break
       case'%':
        res = (a*b)/100; break;
       default:
        show('unknown operation');
        return;
    }
    show(res);
}

document.querySelectorAll('button.op').forEach
(btn=>{
    btn.addEventListener('click',()=>{
        calculate(btn.dataset.op);
    });
});

document.getElementById('clear').addEventListener('click',(=>{
    ainput.value=";
    binput.value=";
    show('result will appear here');
});

document.getElementById('swap').addEventListener('click',()=>{
    const tmp=ainput.value;
    ainput.value=binput.value;
    binput.value=tmp
});

document.getElementById('percent').addEventListener('click',()=>calculate('%'));

document.getElementById('equals').addEventListener('click''()=>{
    show('Click one of the operation buttons to calculate.');
});