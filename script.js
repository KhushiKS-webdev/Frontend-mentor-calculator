let input=document.querySelector('.display');
let buttons=document.querySelectorAll('button');
let theme1=document.getElementById('one');
let theme2=document.getElementById('two');
let theme3=document.getElementById('three');
let body=document.querySelector('body')
let toggle=document.getElementsByClassName('circle')

let currentInput='';
let sound=new Audio('./assets/click.mp3')
sound.volume=0.5;
//Number formatting
function formatNumber(num){
    if(num===''|| num==='error') return num;
    let str=num.toString().replace(/,/g, '')
    if(/[+\-*/x]/.test(str)){
         return num;
    }
    if(str.includes('.')){
        let parts=str.split('.')
        parts[0]=Number(parts[0]).toLocaleString('en-IN');
        return parts.join('.')
    }
    let val=Number(str)
        if(isNaN(val))  return num;
    
       return val.toLocaleString('en-IN')
}


theme2.addEventListener('click',()=>{
    document.body.className='theme2';
    
    
});
theme3.addEventListener('click',()=>{
    document.body.className='theme3'
    console.log("theme 3 Active");
    
    
});
theme1.addEventListener('click',()=>{
    document.body.className='theme1'
    
});

buttons.forEach(btn => {
    btn.addEventListener('click',(e)=>{
        sound.currentTime=0;
        sound.play()
        let val=e.target.innerHTML
        if(val==='='){
           try{
            let expression=currentInput.replace(/,/g, '').replace(/x/gi, '*');
            let result=eval(expression);
            currentInput=result.toString()
            
            input.value=formatNumber(currentInput)
           }
           catch(error){
              input.value='error';
              currentInput=''
           }
        }
        else if(val=== 'RESET'){
            currentInput='';
            input.value=currentInput;
        }
        else if(val==='DEL'){
            currentInput=currentInput.toString().slice(0,-1)
            input.value=formatNumber(currentInput);
        }
              
        else if(['+','-','/','x'].includes(val)){
                currentInput+=val;
                input.value=currentInput
             }
        else{
                currentInput+=val;
                input.value=formatNumber(currentInput)
            }
            
        });
    });
    

//keyBoard Support
document.addEventListener('keydown',(e)=>{
    if(!isNaN(e.key) || e.key==='.'){
        currentInput+=e.key;
        input.value=formatNumber(currentInput);
    }else if(['+','-','/','*'].includes(e.key)){
        currentInput+=e.key;
        input.value=currentInput
    }

 
    if(e.key==='X' || e.key.toLowerCase()==='x'){
        currentInput+='*';
        input.value=currentInput;
    }
    if(e.key==='Enter'){
        e.preventDefault();
        try{
            currentInput=eval(currentInput.toString().replace(/,/g, '').replace(/x/gi, '*')).toString();
            input.value=formatNumber(currentInput);
        }
        catch(error){
            input.value='error'
            currentInput=''
        }
    }
        if(e.key==='Backspace'|| e.key==='Delete'){
            e.preventDefault();
            currentInput=currentInput.toString().slice(0,-1)
            input.value=formatNumber(currentInput);
        }
        if(e.key==='Escape'){
            e.preventDefault()
            currentInput='';
            input.value='';
        }
        
    
});





