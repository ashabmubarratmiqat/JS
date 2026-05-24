console.log(`Hagu`);

console.log(`





`);



// window.alert(`This Is an ALERT.......HAGU............Please answer the following question if you're not a 💩💩`)




// COMMENT

/*  MULTy

    line

    comment.
    .
    .
    .
    SHREK

*/



document.getElementById("REAL_BALDING").textContent = `REAL BALDING`;




let HAGU= 1;                                           //NUMBER

console.log(HAGU)

console.log(`ALAS!!!...YOU'VE HAGU-ed only ${HAGU} time today📉📉📉`);




console.log(typeof HAGU);





let x;
x=40;
console.log(x)

console.log(`THE FINE FOR THIS WILL BE $${x}.`);

console.log(typeof x);


console.log(`





`);





let HALLO= "123MEOW321";                                   //STRING ////////// NOTE::  STRING = {MEOW} + NUMBERS {123} 
console.log(HALLO)

console.log(typeof HALLO);

console.log(`Cat Says,"${HALLO}"...`);



console.log(`





`);




let I_am_a_Nerd = false;                                    //      BOOLEAN

let I_am_a_Web_Developer = true;
console.log(typeof I_am_a_Nerd);

console.log(typeof I_am_a_Web_Developer);

console.log(`I am a Nerd : ${I_am_a_Nerd}`);

console.log(`I am a Web Developer : ${I_am_a_Web_Developer}`);





console.log(`





`);












let Name = "Miqat";

let Age = 14;

let Is_Web_Developer = true;

document.getElementById("1h").textContent = `🐉 Hey...    ${Name} 🐉 `;

document.getElementById("2h").textContent = `💩 You're ${Age} Years Old 💩`;

document.getElementById("3h").textContent = ` You're a Web Developer : ${Is_Web_Developer}`;


console.log(`





`);















let Class_1_Students = 21;

Class_1_Students = Class_1_Students + 10;

console.log(Class_1_Students);




let Class_2_Students = 21;

Class_2_Students = Class_2_Students - 10;

console.log(Class_2_Students);




let Class_3_Students = 21;

Class_3_Students = Class_3_Students * 10;

console.log(Class_3_Students);




let Class_4_Students = 20;

Class_4_Students = Class_4_Students / 10;

console.log(Class_4_Students);




let Class_5_Students = 21;

Class_5_Students = Class_5_Students / 10;

console.log(Class_5_Students);




let Class_6_Students = 21;

Class_6_Students = Class_6_Students % 10;

console.log(Class_6_Students);




let Class_7_Students = 2;

Class_7_Students = Class_7_Students ** 3;

console.log(Class_7_Students);




let Class_8_Students = 4;

Class_8___EXTRA___Students = Class_8_Students ** 4;

console.log(Class_8___EXTRA___Students);











Class_8_Students+= 4;

console.log(Class_8_Students);






/*




        ETA ER AGER JINSHGULO LEKHAR SH0RTCUT





        PROTTEKTAR KHETRE EMNE SHORASHORI + , - , * ... KORA JAE






*/



Class_8_Students++;

console.log(Class_8_Students);




Class_8_Students--;

console.log(Class_8_Students);




console.log(`





`);



let result= 2**4 + 3 - 4 * (4 % 2) / 3;

console.log(result);




console.log(`








`);


//let Poop = window.prompt("Have you 💩💩 today ???")

//console.log(`${Poop},Thanks for asking...🚽💩💩🧻🧻`);










const PI = 3.14159;


let dots = "...";












document.getElementById("Submit").onclick = function(){

let radius;

radius = document.getElementById("input").value;

radius = Number(radius);

let circumference = 2 * PI * radius;

    console.log(`Your circumference is${dots} ${circumference} cm`);

    document.getElementById("Name1_Overflow").textContent = circumference;

    document.getElementById("Name2").textContent = circumference;
}



    
console.log(`








`);

    























let p = "Hagu";

let o= "Hagu";

let i = "Hagu";


p = Number(p);

o = String(o);

i = Boolean(i);


console.log( p , typeof p);
console.log( o , typeof o);
console.log( i , typeof i);




console.log(`

`);




let q = "5";

let w= "5";

let e = "5";


q = Number(q);

w = String(w);

e = Boolean(e);


console.log( q , typeof q);
console.log( w , typeof w);
console.log( e , typeof e);






console.log(`

`);




let m = true;

let n= true;

let b = true;


m = Number(m);

m += 1;

n = String(n);

b = Boolean(b);


console.log( m , typeof m);
console.log( n , typeof n);
console.log( b , typeof b);













console.log(`

`);




m = false;

n= false;

b = false;


m = Number(m);

n = String(n);

b = Boolean(b);


console.log( m , typeof m);
console.log( n , typeof n);
console.log( b , typeof b);















console.log(`

`);




let l = "";

let k= "";

let j = "";


l = Number(l);

k = String(k);

j = Boolean(j);


console.log( l , typeof l);
console.log( k , typeof k);
console.log( j , typeof j);











console.log(`

`);




let v;

let c;

let d;


v = Number(v);

c = String(c);

d = Boolean(d);


console.log( v , typeof v);
console.log( c , typeof c);
console.log( d , typeof d);




    
console.log(`








`);


























const COWNTDOWN_Button1 = document.getElementById("COWNTDOWN_Button1");

const COWNTDOWN_Button2 = document.getElementById("COWNTDOWN_Button2");

const COWNTDOWN_Button3 = document.getElementById("COWNTDOWN_Button3");

const COWNTDOWN = document.getElementById("COWNTDOWN");


let count = 0;






COWNTDOWN_Button1.onclick = function(){

    count++;

    COUNTDOWN.textContent = count;
}




COWNTDOWN_Button3.onclick = function(){

    count--;

    COUNTDOWN.textContent = count;
}



COWNTDOWN_Button2.onclick = function(){

    count = 0;

    COUNTDOWN.textContent = count;
}

















let score = 0;

let intervalId = null;

let ARENA = document.getElementById("ARENA");

let score2 = 0;

let score3 = score + score2;











let countdownElement = document.getElementById("TIMER_SEC");
let timerInterval;
let timeLeft = 30;

ARENA.addEventListener("mouseenter", function() {
    // Prevent multiple timers if hovering multiple times
    clearInterval(timerInterval); 
    timeLeft = 30; 
    countdownElement.textContent = timeLeft;

    timerInterval = setInterval(function() {
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            countdownElement.textContent = "0";
        } else {
            timeLeft--;
            countdownElement.textContent = timeLeft;


            if(timeLeft <= 0){

                document.getElementById("SCORE").style.opacity = " 100% ";

                document.getElementById("SCORE_BAR").style.opacity = " 100% ";

                document.getElementById("ARENA_SCORE").style.opacity = " 0% ";

                document.getElementById("TARGET_SCORE").style.opacity = " 0% ";

                document.getElementById("ARENA_SCORE_BAR").style.opacity = " 0% ";

                document.getElementById("TARGET_SCORE_BAR").style.opacity = " 0% ";



            }
        }
    }, 1000);
});












ARENA.onclick = function(){

    score-=30;

    document.getElementById("ARENA_SCORE").textContent = score;




    document.getElementById("SCORE").textContent = score + score2;
}




ARENA.addEventListener('mousedown', () => {



    if (!intervalId) {


        intervalId = setInterval(() => {

            score-=100;

            document.getElementById("ARENA_SCORE").textContent = score;

           

            


document.getElementById("SCORE").textContent = score + score2;

        }, 300);



    }


}



);



ARENA.addEventListener('mouseup', stopCount);

ARENA.addEventListener('mouseleave', stopCount);


function stopCount() {


    clearInterval(intervalId);

    intervalId = null;




    document.getElementById("SCORE").textContent = score + score2;
}















document.getElementById("target").onclick = function(){

 

    score2+=30;

    document.getElementById("TARGET_SCORE").textContent = score2;


    


document.getElementById("SCORE").textContent = score + score2;
}
















document.getElementById("target").addEventListener('mousedown', () => {



    if (!intervalId) {


        intervalId = setInterval(() => {

            score2+=100;

            document.getElementById("TARGET_SCORE").textContent = score2;



            document.getElementById("SCORE").textContent = score + score2;
           

        }, 300);



    }


}



);



document.getElementById("target").addEventListener('mouseup', stopCount);

document.getElementById("target").addEventListener('mouseleave', stopCount);


function stopCount() {


    clearInterval(intervalId);

    intervalId = null;




    document.getElementById("SCORE").textContent = score + score2;
}































































console.log(Math.PI);

console.log(Math.E);




console.log(`


`);


let we = 3.6;

let le = 2.402548345347;

let wanka;

let lanka = 3;


wanka = Math.round(we);


console.log(wanka);







wanka = Math.floor(we);


console.log(wanka);









wanka = Math.ceil(we);


console.log(wanka);









wanka = Math.trunc(le);


console.log(wanka);







le = 2;

wanka = Math.pow(le , lanka);


console.log(wanka);








le = 25;

wanka = Math.sqrt(le);


console.log(wanka);








le = 10;

wanka = Math.log(le);


console.log(wanka);








le = 45;

wanka = Math.sin(le);


console.log(wanka);








le = 45;

wanka = Math.cos(le);


console.log(wanka);








le = 45;

wanka = Math.tan(le);


console.log(wanka);








le = -69;

wanka = Math.abs(le);


console.log(wanka);









le = -69;

wanka = Math.sign(le);


console.log(wanka);









le = 69;

wanka = Math.sign(le);


console.log(wanka);









le = 0;

wanka = Math.sign(le);


console.log(wanka);









le;

wanka = Math.sign(le);


console.log(wanka);

















let max = Math.max(we , le , wanka);


console.log(max);






let min = Math.min(we , le , wanka);


console.log(min);














































let RNbtn = document.getElementById("RNbtn");

let RNL1 = document.getElementById("RNL1");

let RNL2 = document.getElementById("RNL2");

let RandomNum1;

let RandomNum2;


const Min = 1;

const Max = 9;


RNbtn.onclick = function(){

    RandomNum1 = Math.floor(Math.random() * Max) + Min;

    RandomNum2 = Math.floor(Math.random() * Max) + Min;



    RNL1.textContent = RandomNum1; 

    RNL2.textContent = RandomNum2;
}



















const Ageh1 = document.getElementById("Ageh1");

const ageinp = document.getElementById("ageinp");

const Submit2 = document.getElementById("Submit2");

let aGe;

Submit2.onclick = function(){

    aGe = ageinp.value;

    aGe = Number(aGe);




if(aGe >= 100){

    Ageh1.textContent = "Hello Great Ancestor...Hope You'll Die Soon 👻 👻...";
}

    

else if(aGe >= 60){

    Ageh1.textContent = "Well...You should be ready to Jump into the grave ☠️ ANYTIME NOW ☠️";
}

    

else if(aGe >= 30){

    Ageh1.textContent = "From now on...You'll get only FATTER as you're a FAT-HER 🐵 🐵";
}

    

else if(aGe >= 25){

    Ageh1.textContent = "Why are you Unemployed 🐼 and FAT 🎅🎅 🍔 🍕 🍟";
}

    

else if(aGe >= 18){

    Ageh1.textContent = "💩 THE TUTORIAL HAS ENDED 💩";
}

    

else if(aGe == 14){

    Ageh1.textContent = "At This point...I'd Have to roast Myself 🗿 🗿";
}

    

else if(aGe >= 12){

    Ageh1.textContent = "💸 Learn 💰 Web Development 💰 💸";
}

    

else if(aGe >= 8){

    Ageh1.textContent = "DO NOT HAGU IN YOUR PANT 💩💩👾😷😷";
}


    

else if(aGe >= 2){

    Ageh1.textContent = "🍨 There is no 🍦IceCream🍭 in this web 🍧";
}


    

else if(aGe == 1){

    Ageh1.textContent = "Hello Gen Beta...👶👶";
}


    

else if(aGe == 0){

    Ageh1.textContent = `A LITERAL "25yo 👵👵 UNEMPLOYED MAN" 's age is 0...SERIOUSLY.`;
}



    

else if(aGe <= 0){

    Ageh1.textContent = "How does it feel to do everything for free in there?? 👴👴👴";
}




else{

    Ageh1.textContent = `YOU ARE NOT ${ageinp.value} YEARS OLD.......TRY AGAIN`;
}


}







































const CB1 = document.getElementById("CB1");



const R1 = document.getElementById("R1");

const R2 = document.getElementById("R2");

const R3 = document.getElementById("R3");


const ru = document.getElementById("ru");









const PurLabel = document.getElementById("PurLabel");

const Disc_call = document.getElementById("Disc_call");

let confirm = document.getElementById("confirm");

let PurL = document.getElementById("PurL");









let orderh1 = document.getElementById("orderh1");

let odinp = document.getElementById("odinp");

let odsub = document.getElementById("odsub");








CB1.onclick = function(){

    
if(CB1.checked){



    CB1L.textContent = `Now...Answer The Following Question`;



    ru.textContent = `Are You...`;
    

    
    



    R1.onclick = function(){

        if(R1.checked){

            ru.textContent = `So...You're a Male 😎 😎`;


            
















            

            
            
            



            odsub.onclick = function(){


                switch(true){
                            
                
                                    
                            
                    case odinp.value >= 7 :
                
                    
                
                    orderh1.textContent = `Well...You are one of the Best Male customer`;
                
                    
                
                    break;
                
                
                
                
                    case odinp.value >= 5 :
                
                    
                
                
                    orderh1.textContent = `Well...You are a regular Male customer`;
                
                    
                
                    break;
                
                
                
                
                    case odinp.value >= 3 :
                
                    
                
                
                    orderh1.textContent = `Please...rate us with a pic if you liked the product`;
                
                    
                
                    break;
                
                
                
                
                    case odinp.value >= 1 :
                
                    
                
                
                    orderh1.textContent = `Thanks for bying...`;
                
                    
                
                    break;
                
                
                
                
                    case odinp.value == 0 :
                
                    
                
                
                    orderh1.textContent = `Are you Homeless??👵👴`;
                
                    
                
                    break;
                
                
                
                
                    case odinp.value < 0 :
                
                    
                
                
                    orderh1.textContent = `Did YOU steal the TOILET from our Bathroom??😒😒`;
                
                    
                
                    break;








                    default :


                    orderh1.textContent = `Do you have Down Syndrome??`;
                
                
                
                
                
                
                }
                
                
                
                
                }
                
                
                



















   
    


    Disc_call.textContent = `For Males...We have 33.33% Discount`;


    confirm.onclick = function(){

       if(confirm.checked){

        
            

        let purchase = document.getElementById("purchase").value;
            
        let discount = purchase * (33.33 / 100);

        discount = purchase >= 20 ? discount = purchase * (33.33 / 100) : discount = false;

        let total =  purchase - discount;
























        


  

        

         if(purchase > 0){

            purchase = Number(purchase);

        

            PurL.textContent = `Your total will be $${total}💸💸`;
        
        }

    


     else if(purchase == 0){


        purchase = Number(purchase);

        purchase = false;
        

        PurL.textContent = `You did not 💸💸 purchase 💸💸 anything...`;
    }


    
        
    else if(purchase = String(purchase)){
        
        purchase = String(purchase);

       

     PurL.textContent = `Are you autistic??`;

    }


 if(purchase = Number(purchase) && purchase < 0){


    purchase = Number(purchase);

    purchase < 0


    PurL.textContent = `DID YOU LITERALLY JUST 📉"BANKRUPT"📉 US 💸😭😭💸`;

}














       






    










        }
    }



}

}




    R2.onclick = function(){

        if(R2.checked){

            ru.textContent = `So...You're a Female 💄 💍 👜`;


            Disc_call.textContent = `For Females...We have 50% Discount`;



















            
















            

            
            
            



            odsub.onclick = function(){


                switch(true){
                            
                
                                    
                            
                    case odinp.value >= 15 :
                
                    
                
                    orderh1.textContent = `Well...You are one of the Best Female customer`;
                
                    
                
                    break;
                
                
                
                
                    case odinp.value >= 10 :
                
                    
                
                
                    orderh1.textContent = `Well...You are a regular Female customer`;
                
                    
                
                    break;
                
                
                
                
                    case odinp.value >= 6 :
                
                    
                
                
                    orderh1.textContent = `Please...rate us with a pic if you liked the product`;
                
                    
                
                    break;
                
                
                
                
                    case odinp.value >= 1 :
                
                    
                
                
                    orderh1.textContent = `Thanks for bying...`;
                
                    
                
                    break;
                
                
                
                
                    case odinp.value == 0 :
                
                    
                
                
                    orderh1.textContent = `Is your Husband Homeless??👵👴`;
                
                    
                
                    break;
                
                
                
                
                    case odinp.value < 0 :
                
                    
                
                
                    orderh1.textContent = `Did YOU steal the Makeup Equipment from our Dressing Room??😒😒`;
                
                    
                
                    break;








                    default :


                    orderh1.textContent = `Do you have Down Syndrome??`;
                
                
                
                }
                
                
                
                
                }
                
                
                



















            
    confirm.onclick = function(){

        if(confirm.checked){
 
         
             
 
         let purchase = document.getElementById("purchase").value;

         let discount = purchase * (50 / 100);

         discount = purchase >= 40 ? discount = purchase * (50 / 100) : discount = false;
 
         let total =  purchase - discount;



















         
        

         if(purchase > 0){

            purchase = Number(purchase);

        

            PurL.textContent = `Your total will be $${total}💸💸`;
        
        }

    


     else if(purchase == 0){


        purchase = Number(purchase);

        purchase = false;
        

        PurL.textContent = `You did not 💸💸 purchase 💸💸 anything...`;
    }


    
        
    else if(purchase = String(purchase)){
        
        purchase = String(purchase);

       

     PurL.textContent = `Are you autistic??`;

    }


 if(purchase = Number(purchase) && purchase < 0){


    purchase = Number(purchase);

    purchase < 0


    PurL.textContent = `DID YOU LITERALLY JUST 📉"BANKRUPT"📉 US 💸😭😭💸`;

}








 
 
         }
     }
    }

    }


    R3.onclick = function(){

        if(R3.checked){

            ru.textContent = `So...You're a Hijra 👾 💩`;



















            
















            

            
            
            



            odsub.onclick = function(){


               switch(true){


                        
                case odinp <= 0 :
                
                orderh1.textContent = `TaKe WhAtEvEr We HaVe😱😭😭`;

            
        

                break;


                case odinp >= 0 :
                
                orderh1.textContent = `TaKe WhAtEvEr We HaVe😱😭😭`;


                break;



               }
                
                
                
                    
                
                    
                            
                }
                
                
                
                
                
                
                
                






                odsub.onclick = function(){


                    switch(true){
                                
                    
                                        
                                
                        case odinp.value > 0 :
                    
                        
                    
                        orderh1.textContent = `TAKE WHATEVER WE HAVE😱😨😭😭`;
                    
                        
                    
                        break;
                    


                    
                        case odinp.value < 0 :
                    
                        
                    
                    
                        orderh1.textContent = `TAKE WHATEVER WE HAVE😱😨😭😭`;
                    
                        
                    
                        break;
    
    
    
                        case odinp.value == 0 :
                    
                        
                    
                    
                        orderh1.textContent = `TAKE WHATEVER WE HAVE😱😨😭😭`;
                    
                        
                    
                        break;
    
    




    
    
    
    
    
                        default :
    
    
                        orderh1.textContent = `Do you have Up Syndrome??`;
                    
                    
                    
                    }
                    
                    
                    
                    
                    }
                    
                    
                    
    
    
    
    
    












            Disc_call.textContent = `For Hijras💩💩...We have -100% Discount + Tax + Vat`;




            
    confirm.onclick = function(){

        if(confirm.checked){
 
         
             
 
         let purchase = document.getElementById("purchase").value;
             
         let discount = purchase * (-100 / 100);

         discount = purchase >= 0 ? discount = purchase * (-100 / 100) : discount = false;
 
         let total =  purchase - discount;





















         
        

         if(purchase > 0){

            purchase = Number(purchase);

        

            PurL.textContent = `Your total will be $${total}💸💸`;
        
        }

    


     else if(purchase == 0){


        purchase = Number(purchase);

        purchase = false;
        

        PurL.textContent = `You did not 💸💸 purchase 💸💸 anything...`;
    }


    
        
    else if(purchase = String(purchase)){
        
        purchase = String(purchase);

       

     PurL.textContent = `Are you autistic??`;

    }


 if(purchase = Number(purchase) && purchase < 0){


    purchase = Number(purchase);

    purchase < 0


    PurL.textContent = `DID YOU LITERALLY JUST 📉"BANKRUPT"📉 US 💸😭😭💸`;

}









 
         }
     }



        }









        
    }




}


}






    R1.onclick = function(){

        if(R1.checked){

            ru.textContent = `⚠️Warning⚠️ : You did not Follow`;
        }
    }



    R2.onclick = function(){

        if(R2.checked){

            ru.textContent = `⚠️Warning⚠️ : You did not Follow`;
        }
    }




    R3.onclick = function(){

        if(R3.checked){

            ru.textContent = `⚠️Warning⚠️ : You did not Follow`;
        }
    }
































    
console.log(`








`);


let Ramadan = "      Will-End-Soon      ";


console.log(Ramadan.charAt(0));

console.log(Ramadan.indexOf("l"));

console.log(Ramadan.lastIndexOf("l"));

console.log(Ramadan.length);



console.log(Ramadan);



Ramadan = Ramadan.trim();

console.log(Ramadan);






Ramadan = Ramadan.toUpperCase();

console.log(Ramadan);






Ramadan = Ramadan.toLowerCase();

console.log(Ramadan);       








console.log(Ramadan);

console.log(Ramadan);

console.log(Ramadan);






Ramadan = Ramadan.repeat(2);

console.log(Ramadan);   








ramadan = Ramadan.startsWith("");

console.log(ramadan);









ramadan = Ramadan.endsWith(" ");

console.log(ramadan);







ramadan = Ramadan.includes("-");

console.log(ramadan)












Ramadan = Ramadan.replaceAll( "will-end-soon" , " Hagu " );

console.log(Ramadan);  



Ramadan = Ramadan.replaceAll( " " , " $ " );

console.log(Ramadan);   



Ramadan = Ramadan.padStart( 30 , "*" );

console.log(Ramadan);   





Ramadan = Ramadan.padEnd( 40 , "*" );

console.log(Ramadan);   





console.log(`








`);



















































let fullName = " aShAb mUbaRrAt  ";





let firstChar = fullName.trim().slice( 0 , 1);

let lastChar = fullName.trim().slice( -1);



let lastName = fullName.trim().slice( 6 , 14);

let lastFirstChar = lastName.trim().slice( 0 , 1 );





let firstName = fullName.trim().slice( 0 , 5).slice( 0 , 1).toUpperCase() + fullName.trim().slice( 0 , 5).slice( 1 ).toLowerCase();

lastName = fullName.trim().slice( 6 , 14).slice( 0 , 1 ).toUpperCase() + fullName.trim().slice( 6 , 14).slice( 1 ).toLowerCase();



fullName = firstName + " " + lastName;


console.log(fullName);


console.log(``);



console.log(firstName);

console.log(lastName);



console.log(firstChar);

console.log(lastFirstChar);

console.log(lastChar);






    
console.log(`








`);























let EidisinDays = -10000;


if(EidisinDays = 0  ||  EidisinDays <= 0){

    console.log('Eid Muabarrak!!');
}


console.log(``);









let Salami = 100;


if( Salami < 3000  &&  Salami >= 1000 ){

    console.log('I am broke😢😢');
}
else if( Salami < 1000 ){

    console.log(' ☠️ BANKRUPT ☠️ ');
}
else{

    console.log('Anna Rich-ei Habibi 😵💰💰💸😵😎💸💵💵😎');
}
        

console.log(``);











let Trip_E_Jabo = true;


if(!Trip_E_Jabo){       //              !  ase  bole  ultae  likhte  hoche

    console.log("I won't go to the Trip");
}
else{

    console.log('I wil go to the Trip');
}


console.log(`


`);





    
  





























let Hagu = true;                                //      =

let Hagued = 2;

let Hagu_Speech = 69;



if(Hagu === "true"){                            //      ===

    console.log(`You hagued`);
}
else{

    console.log(`You didn't hagu`);
}

console.log(``);





    
if(Hagu_Speech != "69"){                                    //      !=

    console.log(`You hagued`);
}
else{

    console.log(`You Had a Hagu Speech💩💩`);
}

console.log(``);




 
if(Hagu_Speech !== "69"){                                    //      !==

    console.log(`You hagued`);
}
else{

    console.log(`You Had a Hagu Speech💩💩`);
}

console.log(``);









if(Hagued == Number(Hagued)){                               //      ==

    if(Hagued == 1  || Hagued == -1){

        console.log(`You hagued ${Hagued} time today`);
    }

    else{

        console.log(`You hagued ${Hagued} times today`);
    }
}

console.log(`




`);







































for( let i = 10;  i >= -100; i-- ){

    

    if( i == 6 || i == 9 ){

        continue;
    }
    
    if( i == 0 ){

        break;
    }

    console.log(i);
}



console.log(`Eid Mubarrak!!`);

console.log(`



`);
























const Minnum = 1;

const Maxnum = 100;

const Randnum = Math.floor( Math.random() * (Maxnum - Minnum + 1) ) + Minnum ;











let attempts = 1;


let title1 = document.getElementById("Guess");

let title2 = document.getElementById("Guess2");




let Submit_1 = document.getElementById("Submit5");


Submit_1.onclick = function(){

    


    
let guess = document.getElementById("Guess_INP").value;

guess = Number(guess);










let tresure = Randnum * (-1);
















    if(guess < Randnum  &&  guess >= 1  &&  guess <= 100){

        title1.textContent = `✖️  "${guess}" is Too 🌠Low🌠  ✖️`;
        
        

        title2.textContent = `Attempts :  ${attempts++}`;
        
    }





    else if(guess > Randnum  &&  guess >= 1  &&  guess <= 100){

        title1.textContent = `✖️  "${guess}" is Too  🎈High🎈   ✖️`;
        
        


        title2.textContent = `Attempts :  ${attempts++}`;

    }






    else if(guess === Randnum){

        title1.textContent = `✔️ You've guessed The Number!! 🎯 (  ${Randnum}  ) 📌 ✔️`;

        
        

        title2.textContent = `Attempts :  ${attempts++}`;
        


        
        
    }
    















    else if(isNaN(guess)){

        title2.textContent = `⚠️  It is a Number...😑😑  ⚠️`;

        title1.textContent = `G  T  N`;
    }










    else if( guess <= 1  ||  guess >= 100 ){

        title2.textContent = `⚠️ From 1 to 100 ⚠️`;

        title1.textContent = `G  T  N`;










        if( guess == 911 ){

        title2.textContent = ` 🎇 🎆 `;

        title1.textContent = ` 💣 ✈️ 🏰 💣 `;
        }



        else if( guess === tresure ){

            title1.textContent = ` 🎇 💣  You've Found The Secret  ENDING!!  💣 🎇 `;
    
            title2.textContent = ` 🎁 _ 🎊 _  Attempts : 🎈 ${attempts} _ 🎉 _ 🎊 `;
            }






    }














}
console.log(`


`);
















































function Hola( a , r ){

    let add = a * r;

    return add;
}

console.log(   Hola( 2 , 3 )   ,   Hola( 2 , 3 )   ,   Hola( 2 , 3 )   ,   Hola( 2 , 3 )   );










function Hola2( sub , traction ){

    let add2 = sub % traction;

    return add2;
}

console.log(   Hola2( 6 , 3 )   ,   Hola2( 5 , 3 )   ,   Hola2( 4 , 3 )   ,   Hola2( 3 , 3 )   );











function Hola3( sub1 , traction1 ){

    let add3 = sub1 % traction1;

    return sub1;
}

console.log(   Hola3( 6 , 3 )   ,   Hola3( 5 , 3 )   ,   Hola3( 4 , 3 )   ,   Hola3( 3 , 3 )   );

















function isEven( FN ){

    if( FN % 2 === 0 ){

        return console.log(` Even `);

    }
    else{

        return console.log(` Odd `);
    }

    
    
}

console.log( isEven( 3 ) ) ;













function isOdd( UN ){

    return UN % 2 === 0  ?  console.log(` Even `)  :  console.log(` Odd `);
}

console.log( isOdd( 2 ) ) ;









function Display(){

    console.log(`
    
    
    
    Are you ready...`);

    console.log(`      Are You Ready For Tonight.....`);

    console.log(`    ARE YOU READY FOR TONIGHT'S HEAVY WEIGHT CHAMPION......`);

    console.log(`  .......!!!!!! JOHN CENA !!!!!!
    
    
    
    `);

  



}

Display();Display();Display();Display();

console.log(`





`);


































let HAgu = 69;                  //          GLOBAL

console.log(HAgu);      


function function1(){

    let HAgu = 911;                 //          LOCAL

    console.log(HAgu);
}

function function2(){

    let HAgu = 420;                 //          LOCAL

    console.log(HAgu);
}


function1();

function2();








function inpNum(){

    document.getElementById("inpNum_").value = `999`;
}


console.log(`







`);





































                                                    //                      ARRAYS








let MorningRoutine = [ "Hagu" , "Namaz" , "Quran" , "Dumbbell" ];














MorningRoutine[-1] = `WAKEY...WAKEY     : EXTRA (-1)`;                     //              [ -1 ]

console.log(MorningRoutine[-1]);                                           //             [ ]     TO FIND EACH      MorningRoutine Parts










MorningRoutine.unshift("GO TO THE BATHROOOM!!  Before First (0)");       //              .unshift

console.log(MorningRoutine[0]);



MorningRoutine.push("Sleep     : After Last (6)");                       //              .push

console.log(MorningRoutine[5]);
console.log(``);










                                                                         
















console.log(MorningRoutine.length);                                         //              .length



console.log(MorningRoutine.indexOf("Sleep     : After Last (6)"));          //              .indexOf           `   `     OR     " "         BOTH    ARE    FINE  With Gaps... 




console.log(MorningRoutine.indexOf("MODU"));                                //              .indexOf            WHEN  THE  NAME  ISN'T     -->     IN  THE  LIST   =  -1
console.log(`


`);













console.log(`                NORMAL   ( AT )


`);


for( i = -1; i < MorningRoutine.length; i++ ){                              //              ALL TOGETHER    ( AT )

    console.log(MorningRoutine[i]);    
}

console.log(`



`);






                                    /*                                       OR           ( SHORTCUT )  ( WITHOUT [-1] )



                            
                                                        for( let MorningRoutineParts of MorningRoutine ){                            

                                                            console.log(MorningRoutineParts);    
                                                            }

                                                                                                                                        */ 
















MorningRoutine.sort().reverse();                                              /*                ALPHABETICAL ORDER    +   REVERSED.....FOR ONLY THE BELOW for loop

                                                                                                                    CAN REVERSE IT WITHOUT   ALPHABETICAL ORDER

                                                                              */


console.log(` NORMAL  (SHORTCUT) (AT  WITHOUT  -1) 

    bcz-->SHORTCUT


`);


for( let MorningRoutineParts of MorningRoutine ){                             //              ALL TOGETHER    ( AT  SHORTCUT  WITHOUT  -1 )

    console.log(MorningRoutineParts);    
}
























MorningRoutine.pop();                                                        //             .pop()          TO Eleminate Last Part      [5]

MorningRoutine.shift();                                                     //              .shift()        TO Eleminate [0]


console.log(`



`);









console.log(`      REVERSED  WITH pop()  &&  shift()               

`);



for( i = MorningRoutine.length - 1; i >= -1; i-- ){

    console.log(MorningRoutine[i]);                                         //            REVERSED  AT  with  pop()  &&  shift() 
}






                                    /*                                       OR           ( SHORTCUT )  ( WITHOUT [-1] )



                                                    MorningRoutine.reverse(); 



                                                            
                                                        for( let MorningRoutineParts of MorningRoutine ){                            

                                                            console.log(MorningRoutineParts);    
                                                            }







                                                                                                                                        */ 















console.log(`


`);

console.log(MorningRoutine);                                                //             AT   BUT   DISRESPECTFUL





console.log(`






`);












































                                                                        //      SPREAD OPERATOR     ( TO UNPACK : ARRAYS  &  STRINGS )


                                                                        //      SPREAD OPERATOR   :   ARRAYS


let MatH = [1,3,5,7];

let minimum = Math.min(...MatH);

console.log(minimum);




let maximum = Math.max(...MatH);

console.log(maximum);



                                                                         //      SPREAD OPERATOR   :   STRINGS



let Dajjal = `Biggest Fitnah Of Mankind`;

console.log([...Dajjal].join( "." ).replaceAll( "." , "_" ));



let NightRoutine = [ `Hagu` , `Namaz` , `Walk` , `Quran` , `Go To BED` ]; 

let DailyRoutine = [...MorningRoutine , ...NightRoutine , `Ayat-Ul-Kursi` , `Sleeping Du'a` , `Sleep` ];

console.log(DailyRoutine);


console.log(`

`);



















                                                                         //      REST PARAMETER     ( TO PACK :  STRINGS...OPPOSITE OF  -->  SPREAD OPERATOR )


let HAGU1 = ` HAGU1

`;

let HAGU2 = `HAGU2

`;

let HAGU3 = `HAGU3

`;

let HAGU4 = `HAGU4

`;

let HAGU5 = `HAGU5

`;


function poop(...poops)  //          THIS  poop(...poop2) IS PARAMETER

                    {

    return poops;
}

const poops = poop( HAGU1 , HAGU2 , HAGU3 , HAGU4 , HAGU5 );


console.log(...poops);

console.log(`

`);



                                                                        //              OR,  




function poop2(...poops2){
                                                    
    console.log(...poops2);
}
                                                    
poop2( HAGU1 , HAGU2 , HAGU3 , HAGU4 , HAGU5 );
                          





















function sum( ...numbers ){

   

    let _result_ = 0;

    for( let number of numbers ){

        number = Number(number);

        _result_ += number;
    }

console.log(`The sum of ${numbers.sort()} is ${_result_}

               &

The Average of ${numbers.sort()} is ${(_result_ / numbers.length).toFixed(3)}...
    
    COOL...
    ISN'T IT??`);
}

sum( 2 , 1 , 3 , 6 , 0 , 4 , -1 );

console.log(`

`);
















function FullName( ...Miqat ){

    console.log(Miqat.join(" "));
}

FullName( "Ashab" , "Mubarrat" , "Miqat");

console.log(`






`);













































function Press(){


    
    const ACS = document.getElementById("ACS");

    const Fahhh = document.getElementById("Fahhh");


    let imgs = [];

    let audio = [];
    
    
    




    for( i = 1; i <= 3; i++ ){

        const RandNum = Math.floor( Math.random() * 10  ) + 1;



        if( RandNum == 1 ){


        imgs.push(`<img src="image/${RandNum}.jpg" alt="??" width="150px" height="150px" id="ABSOLUTE_CINEMA1">`);
        
        audio.push(`<audio src="Sound/delon_boomkin-wet-farts-meme-sound-effect-474222.mp3" controls autoplay></audio>`);



        }

        else if( RandNum == 2 ){


        imgs.push(`<img src="image/${RandNum}.jpg" alt="??" width="150px" height="150px" id="ABSOLUTE_CINEMA1">`);

        }



        else if( RandNum == 7 ){


        imgs.push(`<img src="image/${RandNum}.jpg" alt="??" width="150px" height="150px" id="ABSOLUTE_CINEMA1">`);

        }
















        else if( RandNum == 8 ){


        imgs.push(`<img src="image/${RandNum}.gif" alt="??" width="150px" height="150px" id="ABSOLUTE_CINEMA1">`);


        }







        else{

        imgs.push(`<img src="image/${RandNum}.gif" alt="??" width="150px" height="150px" id="ABSOLUTE_CINEMA1">`);



        }
        
        

        
    }

    ACS.innerHTML = imgs.join(``);

    audio.push(`<audio src="Sound/faa2.mp3" controls autoplay></audio>`);
    audio.push(`<audio src="Sound/Unexpected John Cena - And His Name Is John Cena (Meme) (0-2) - Mobiles24.mp3" controls autoplay></audio>`);
    audio.push(`<audio src="Sound/Your Phone Ringing - Funny Asian (3.5-7) - Mobiles24.mp3" controls autoplay></audio>`);



    Fahhh.innerHTML = audio;

}









































let _Password_ = "";






function Password( Chars , UpperCase , LowerCase , Numbers , Symbols ){

    const UpperCaseChars = `ABCDEFGHIJKLMNOPQRSTUVWXYZ`;

    const LowerCaseChars = `abcdefghijklmnopqrstuvwxyz`;

    const SymbolsChars = `!@#$%^&*()_+-={}[]|\:;"'<>,.?/~ `;

    const SymbolsChars2 = "`";

    const NumbersChars = "1234567890";


    let allowedChars = "";

    



    allowedChars += UpperCase ? UpperCaseChars : " ";
    
    allowedChars += LowerCase ? LowerCaseChars : " ";
    
    allowedChars += Numbers ? NumbersChars : " ";

    allowedChars += Symbols ? SymbolsChars : " ";




    
    if(Chars <= 0){

        console.log(`How do you think that without even a SINGLE CHARECTER your password will be valid...`);
            
        }

        
        
        if(allowedChars == "    "){
    
        console.log(`How do you think that without even a SINGLE TYPE Of CHARECTER your password will be valid...`);
                
            }





    for( i = 0; i < Chars; i++ ){

        const RandomChar = Math.floor( Math.random() * allowedChars.length );

        _Password_ += allowedChars[RandomChar];
        
    }







    console.log(_Password_);


    

      

            
    }








const Chars = 8;


const UpperCase = true;

const LowerCase = true;

const Numbers = true;

const Symbols = false;


Password( Chars , UpperCase , LowerCase , Numbers , Symbols );

console.log(`



`);





















































Ex( PlusOhai , 2 , 4 );


function Ex( CB , x , y ){


    let Add = x + y;

    CB(Add);
}

function PlusOhai( Add ){


    console.log(Add);
}
console.log(`



`);
































let abcd = [ "apple" , "ball" , "coconut" , "dog" ];

abcd.forEach(capitalize);

abcd.forEach(display);





function capitalize( element , index , array ){              //          !!!!    EI ORDER EI LIKHTE HOBE              capitalize( element , index , array )

                                                            //                   Baki Tuku Icha Moto Lekha Jabe...

    array[index] = element.charAt(0).toUpperCase() + element.slice(1);
}



function display( element ){


    console.log(element);
}

console.log(`
`);










let onetwothreefour = [ 1 , 2 , 3 , 4 , 5 ];


onetwothreefour.forEach(squared);         //      onetwothreefour.forEach(display);    Er   Age   E-Shokol          onetwothreefour.forEach(squared);        DEOA  JABE

onetwothreefour.forEach(display);         //      onetwothreefour.forEach(display);     onetwothreefour.forEach(squared);     Er     Pore---I     Dite     Hobe





function squared( elm , i , ar ){

    ar[i] = Math.pow(elm , 2);
}


console.log(`



`);











                                                    //                             ESHOB ARRAY + FUNCTION E KAJE LAGE......



                                                    


                                                                    //                      map()



                                //💡📍📍💡📍📍💡          ⚠️⚠️ map()  and  forEach()       ekei....JUST map() E OBHODROTAR SHATHE DEOA HOE ⚠️⚠️         💡📍📍💡📍📍💡//



                                //                          array te   parts = element.split("-")       korle Shokol - Muche Gie  DIVIDED HOBE
                                
                                //                                                                      PORE  console.log(parts[1]);  KORLE PROTHOM ONSH - CHARA DEKHABE






                                                                    //                      filter()



         //   array te   -->   .filter() -->  function er bhitore  -->  return element % 2 === 0;  -->   JEGULA true Kebl SHEGULOI DEKHABE --> [ OBHODRO BHABE ]   








                                                                //              reduce()




let money = [ 12 ,14 ,15 ,13 ,14 ,0.9 ,1 , 0 , -1 ];

const Total = money.reduce(total);

console.log( Total );


function total( pre_num , num ) {

    return pre_num + num ;                                 //               STARTS WITH 0 + 12 = 12 --> 12 + 14 = .......   SAME  WITH   Math.max/min( pre_num , num )
}
console.log( `

` );













                                                                //               function er NAM na likhe :  
                                                                
                                                                
                                                                //                                              const hello = function( element ){

                                                                //                                                                               }
                                                                //                                              CALL KORTE : hello();




                                                                //                AND    .filter/forEach/map ( function(){


                                                                //                                                      } )             lekha jae















                                                                //                      Arrow Functions!
setTimeout( () => {

    console.log( `
    
    
Hagu` );

    console.log( `Hagu2` );

}

, 3000)


const Hola_ = ( Hmmm ) => {                                 //      Hola_   holo funtion er nam

    console.log( Hmmm );
    
}

Hola_( Hola_ );                                             //      map()/filter()/...... egulote  () er bhitore  func  er nam dite hoe na




















const MornRoutine = {                                                           //      objects


    o: "Wake up",

    tw: "Namaz",

    th: "Quran",

    fo: "Coding",

    fi: () => {  console.log(`Wake up.....`); },

    s: function() { console.log(`${this.o} ( Fom bed )`); }                     //      Arrow function e "this" use   -->   hoe NA
   

}

    

console.log(MornRoutine.o);
MornRoutine.fi();
MornRoutine.s();

console.log( `






` );

















function Person( a , b , c , d ){

    this.name = `Name : ${a}`,
    this.profession = `Profession : ${b}`,
    this.AKA = `AKA ${c}`,
    this.MasteredJs = `Mastered JS : ${d}`
    
    this.info = 
    
    () => { console.log(`${this.name}
${this.profession}
${this.AKA}
${this.MasteredJs }`); }


}

const per1 = new Person( `             Miqat` , '    Web-Devoloper' , `               Manager` , `      42.4%` );
const per2 = new Person( `             Hamim` , '    Web-Devoloper' , `              Co-Worker` , `       10%` );
const per3 = new Person( `            Rishadul` , '      Chemist' , `              Co-Worker` , `        0%` );



console.log(per1.name);
console.log(per1.profession);
console.log(per1.AKA);
console.log(per1.MasteredJs);
console.log( `


` );


console.log(per2.name);
console.log(per2.profession);
console.log(per2.AKA);
console.log(per2.MasteredJs);
console.log( `




` );


console.log(per3.name);
console.log(per3.profession);
console.log(per3.AKA);
console.log(per3.MasteredJs);
console.log( `


` );





per1.info();

console.log( `

` );

per2.info();

console.log( `

` );

per3.info();







    
    
    
    























































































const Night =  document.getElementById("Night");


let Mario =  document.getElementById("Mario1")  ||  document.getElementById("Mario1_after_Luigi")  ||  document.getElementById("Luigi");


const MARIO =  document.getElementById("MARIO");





const _Luigi_ =  document.getElementById("Luigi");



const Bowser =  document.getElementById("Mario2");

let Hole =  document.getElementById("Hole");



const NIGHT =  document.getElementById("NIGHT");



const _audio_ =  document.getElementById("_audio_");

const _audio_2 =  document.getElementById("_audio_2");

let gameOver = false;






function checkCollision() {


    if (gameOver) return; // 🚨 STOP EVERYTHING


    let Mario = getPlayer();   // always get current player
    let Hole = document.getElementById("Hole");

    if (!Mario || !Hole) return;

    let m = Mario.getBoundingClientRect();
    let h = Hole.getBoundingClientRect();


    let margin = 87;

    if (
        m.left + margin < h.right &&
        m.right - margin > h.left &&
        m.top + margin < h.bottom &&
        m.bottom - margin > h.top
    ) {
        if (!gameOver) {
            gameOverFunc();
        }
    }
}










let Jump_Num = -1;

let Switch = -1;

let click = 0;


let canClick = true;
let canJump = true;











let inputLocked = true;









function Game_ON(){



    let gameOver = false;








    


    let Mario =  getPlayer();
   




click++;

if ( click === 1 ) {

    _audio_.innerHTML = `<audio src="Sound/showtime.mp3" controls autoplay></audio>`;

    console.log(click);
}





        
    
    








        if (!canClick) return;

        canClick = false;

        

    
        setTimeout(() => {

            canClick = true;

        }, 1000);






        Night.style.pointerEvents = "none";

        setTimeout(() => {
            canClick = true;
            inputLocked = false;
            Night.style.pointerEvents = "auto";
        }, 1000);
    
    













Bowser.style.cssText = `transform: translate(-270% , -288%);
transition: 1s linear;`;




if( Mario ) {
    
Mario.style.cssText = `transform: translate(-70% , -280%);
transition: 1s linear;`;

}




Hole.style.cssText = `transform: translate(-150% , -70%) scale(.2 , .2) rotateY(30deg) rotateX(50deg);
    
animation-name: Hole;
animation-delay: 1s;
animation-duration: 1.85s;
animation-timing-function: linear;
animation-iteration-count: infinite;`;



  

    







const Luigi = `<img src="Image/luigi-run.gif" alt="" class="Mario"  id="Luigi" width="200px">`;

const _Mario_ = `<img src="Image/Mario.gif" alt="" class="Mario"  id="Mario1_after_Luigi" width="200px">`;























document.addEventListener('keydown', (event) => {



    if (gameOver) return;   // 🚨 stop all keys

    if (inputLocked) return;




    let Mario = getPlayer();




    if (Mario.id === "Mario1" || Mario.id === "Mario1_after_Luigi") {



        

        

  
  if (event.key.toLowerCase() === 'w'  &&  canJump  &&  !inputLocked) {




    canJump = false;

    Jump_Num++;






    


  








    
    if( Jump_Num % 2 == 0 ){


        



        let cssText = `transform: translate(-70% , -280%);
        transition: 1s linear;

        animation-name: Jump1;
        animation-duration: .7s;
        animation-iteration-count: 1;
        animation-timing-function: cubic-bezier(0.25, 1, 0.5, 1);`;


        


    
 
        Mario.style.cssText = cssText;



        

        

            _audio_.innerHTML = `<audio src="Sound/moutchitos-mario-grabish-14183.mp3" controls autoplay></audio>`;
    
          
    
   

    }



    else{


        


        let cssText = `transform: translate(-70% , -280%);
        transition: 1s linear;

        animation-name: Jump2;
        animation-duration: .7s;
        animation-iteration-count: 1;
        animation-timing-function: cubic-bezier(0.25, 1, 0.5, 1);`;


        

        _audio_.innerHTML = `<audio src="Sound/moutchitos-mario-grabish-14183.mp3" controls autoplay></audio>`;

    
    
       

            Mario.style.cssText = cssText;
    
    
    }















    
  
    setTimeout(() => {

        canJump = true;

    }, 700);


    

  } 
    }













    else if (Mario.id === "Luigi") {



        
  
  if (event.key.toLowerCase() === 'w' && canJump  &&  !inputLocked) {



    canJump = false;
    

    Jump_Num++;








    
    if( Jump_Num % 2 == 0 ){

        let cssText = `transform: translate(-70% , -200%) scale( 0.4 , 0.4 );
        transition: 1s linear;

        animation-name: Jump3;
        animation-duration: .7s;
        animation-iteration-count: 1;
        animation-timing-function: cubic-bezier(0.25, 1, 0.5, 1);`;


        
        _audio_.innerHTML = `<audio src="Sound/mlpit_luigi_yo-ho.wav" controls autoplay></audio>`;




    
 
        Mario.style.cssText = cssText;
    
   

    }



    else{

        let cssText = `transform: translate(-70% , -200%) scale( 0.4 , 0.4 );
        transition: 1s linear;

        animation-name: Jump4;
        animation-duration: .7s;
        animation-iteration-count: 1;
        animation-timing-function: cubic-bezier(0.25, 1, 0.5, 1);`;


        


        _audio_.innerHTML = `<audio src="Sound/mlpit_luigi_yo-ho.wav" controls autoplay></audio>`;


    
    
       

            Mario.style.cssText = cssText;
    
    

    }















    
  

    

    setTimeout(() => {
        canJump = true;
    }, 700);

    

  } 
    }





















  
  
  if (event.key.toLowerCase() === 's') {





    Switch++;


    if ( Switch % 2 === 0 ) {

        MARIO.innerHTML = Luigi;

        _audio_.innerHTML = `<audio src="Sound/i_am_luigi_number_one.mp3" controls autoplay></audio>`;


        }



            


    else {

        MARIO.innerHTML = _Mario_;

        _audio_.innerHTML = `<audio src="Sound/It's Me Mario! (Super Mario) - QuickSounds.com.mp3" controls autoplay></audio>`;


    }

} 


  















        














});

    




    




        




gameLoop();

}













function getPlayer() {
    return document.querySelector("#MARIO img");
}











function gameOverFunc() {


    




    gameOver = true;



    let Mario = getPlayer();



    // ✅ ALWAYS apply fall

    if (Mario.id === "Luigi") {

        Mario.classList.add("fall2");



        
    setTimeout(() => {

        document.getElementById("Game_OVER").innerHTML =

            `<img src="Image/game-over.png" width="200px">`;


        _audio_.innerHTML =
        
            `<audio src="Sound/gameover.mp3" controls autoplay></audio>`;

    }, 500);

    } 
    
    
    else {

        Mario.classList.add("fall");



        
    setTimeout(() => {

        document.getElementById("Game_OVER").innerHTML =

            `<img src="Image/game-over.png" width="200px">`;


        _audio_.innerHTML =
        
            `<audio src="Sound/gameover.mp3" controls autoplay></audio>`;

    }, 500);

    }



    console.log(`COLLISION`);



   
    Hole.style.cssText = `transform: translate(43.5% , -70%) scale(.2 , .2) rotateY(30deg) rotateX(50deg);
        transition: 1s;
        `;



}








function gameLoop() {
    checkCollision();
    requestAnimationFrame(gameLoop);
}
































































let ttt = document.getElementById("ttt");

const Y_N = document.getElementById("Y_N");

const click_ = document.getElementById("click");

let _Name_2 = document.getElementById("_Name_2");


let _ttt_ = 0;





const _Name_ = document.getElementById("_Name_");

const _NAME_ = document.getElementById("NAME");




let O_or_X_isClicked = 0;



let EnterPressed = 0;
let EnterPressed2 = 0;

let EnterPressedForclick = 0;
let EnterPressedForclick2 = 0;




_Name_.addEventListener( "keydown" , function( event ) {







if( event.key === "Enter" ){



    EnterPressedForclick++;




let _Name_value = _Name_.value.trim();


    _Name_value = String(_Name_value);

    EnterPressed++;




    if ( EnterPressedForclick >= 1 ) {

        click_.innerHTML = `<audio src="Sound/matthewvakaliuk73627-mouse-click-290204.mp3" controls autoplay></audio>`;
    
        }


    
if( _Name_value === "" ){

    Y_N.textContent = `Please...Enter Your Name :`;



    if ( EnterPressed >= 2 ) {

    Y_N.textContent = `Please...Enter Your Name : ${EnterPressed}`;

    }
    
}



else {

    const Yo_name = _Name_value;










Y_N.textContent = `Your Opponent's Name :`;


    _NAME_.innerHTML = `<input type="text" id="_Name_2" draggable="false" spellcheck="false">`;






_Name_2 = document.getElementById("_Name_2");











_Name_2.addEventListener( "keydown" , function( event ) {


    

if( event.key === "Enter" ){


    EnterPressedForclick2++;


    if ( EnterPressedForclick >= 1 ) {

        click_.innerHTML = `<audio src="Sound/matthewvakaliuk73627-mouse-click-290204.mp3" controls autoplay></audio>`;
    
        }






    let _Name_2value = _Name_2.value.trim();

    
        _Name_2value = String(_Name_2value);



        EnterPressed++;
    
    
    

    
    
    
    
        
    if( _Name_2value === "" ){

        EnterPressed2++;

    
        Y_N.textContent = `Please...Enter Your Opponent's Name :`;
    
    
    
        if ( EnterPressed2 >= 2 ) {
    
        Y_N.textContent = `Please...Enter Your Opponent's Name : ${EnterPressed2}`;
    
        }
        
    }

    else if ( _Name_2value === Yo_name ) {

        Y_N.textContent = `You Are NOT your Opponent...`;
    }



    else{

       const Opp_name = _Name_2value;











       Y_N.textContent = `${Yo_name.slice( 0 , 1 ).toUpperCase() + Yo_name.slice( 1 , 24 ).toLowerCase()} ... Choose :`;


       _NAME_.innerHTML = `

       <img src="Image/O1.gif" alt="" width="100px" id="ttt_O" onmouseover="document.getElementById('Circle').play()" onclick="O_Click()">
       <img src="Image/X2.webp" width="125px" alt="" id="ttt_X" onmouseover="document.getElementById('Cross').play()" onclick="X_Click()">
       
       `;

        
       const ttt_O = document.getElementById("ttt_O");

       const ttt_X = document.getElementById("ttt_X");






















    }
    
    


}
});







}






}

});





function O_Click() {


    let O_Click_ = true;

    let i = 0;

    let _123_go = false;


    



    



    


    if ( O_Click_ ) {

        

        i = 1389;

        _123_go = true;
    }



    if ( i === 1389 ) {

        ttt.innerHTML = `<div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_1"   onclick="_ttt_1_()">     </div>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_2"   onclick="_ttt_2_()">     </div>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_3"   onclick="_ttt_3_()">     </div> <br>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_4"   onclick="_ttt_4_()">     </div>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_5"   onclick="_ttt_5_()">     </div>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_6"   onclick="_ttt_6_()">     </div> <br>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_7"   onclick="_ttt_7_()">     </div>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_8"   onclick="_ttt_8_()">     </div>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_9"   onclick="_ttt_9_()">     </div>`;


    click_.innerHTML = `<audio src="Sound/3-2-1-go-green-screen-footage-2xoehcl8evq.mp3" controls autoplay></audio>`;
    }

    

    

    





    if ( _123_go ) {




        setTimeout(() => {

            I321_GO_Text.style.cssText = `
    
            font-size: 4em;
            
            animation: Go_123 ease-in-out 4.8s;
            animation-iteration-count: 1;
            display: inline-block;
        
            color: rgb(255, 213, 176);
            text-shadow: 0px 0px 20px rgb(255, 221, 185);
        transform: translate( 0px , -840px ) scale( 1.3 , 1.3 ); `;
    
    
    
    
            I321_GO_Text.textContent = `3`;


            ttt.style.background = `url(Image/MGI1.gif) center / 40% auto repeat fixed`;


            ttt.style.boxShadow = `0px 0px 40px rgba(0, 4, 255, 0.546)`;
     


            ttt.style.border = `3px double rgb(0, 0, 0)`;
     
     
            setTimeout(() => {
     
             I321_GO_Text.textContent = `2`;


            ttt.style.background = `url(Image/vegeta.gif) center / 33.33% auto repeat fixed`;


            ttt.style.boxShadow = `0px 0px 45px rgba(132, 0, 255, 0.446)`;
             


            ttt.style.border = `3px double rgb(0, 0, 0)`;
     
     
     
     
             setTimeout(() => {
     
                 I321_GO_Text.textContent = `1`;


            ttt.style.background = `url(Image/224617.gif) center / 30% auto repeat fixed`;


            ttt.style.boxShadow = `0px 0px 50px rgba(132, 0, 255, 0.446)`;



            ttt.style.border = `3px double rgb(0, 0, 0)`;


                 setTimeout(() => {
     
                    I321_GO_Text.textContent = ``


                    ttt.style.background = `url(Image/tumblr_59def64364357e73ed519c7cbf08de8d_1e6a596b_640.gif) center / 35% repeat fixed`;


                    ttt.style.boxShadow = `0px 0px 55px rgb(33, 0, 64)`;



                    ttt.style.border = `3px double rgb(0, 0, 0)`;
                        }, 1000);

                 
    
    
                 


                   
     
     
                 
                 
                    
     
     
             
                }, 1000);
     
     
     
     
         
            }, 1000);
     
     
     
     
     
         }, 500);






         
    
         



    }



















    
    



    
    
    


   }










   function X_Click() {

    let X_Click_ = true;

    let i = 0;

    let _123_go = false;


    





    


    if ( X_Click_ ) {


        i = 1389;

        _123_go = true;
    }



    if ( i === 1389 ) {

        ttt.innerHTML = `<div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_1"   onclick="_ttt_1_2()">     </div>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_2"   onclick="_ttt_2_2()">     </div>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_3"   onclick="_ttt_3_2()">     </div> <br>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_4"   onclick="_ttt_4_2()">     </div>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_5"   onclick="_ttt_5_2()">     </div>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_6"   onclick="_ttt_6_2()">     </div> <br>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_7"   onclick="_ttt_7_2()">     </div>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_8"   onclick="_ttt_8_2()">     </div>
    <div class="ttt_box"><img src="Image/341e800b1f29d3e34ea2eba5a6af205c.gif" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()" alt="" width="100px" height="100px" class="ttt__" id="ttt_9"   onclick="_ttt_9_2()">     </div>`;



    click_.innerHTML = `<audio src="Sound/3-2-1-go-green-screen-footage-2xoehcl8evq.mp3" controls autoplay></audio>`;

    

    }






    if ( _123_go ) {




        setTimeout(() => {

            I321_GO_Text.style.cssText = `
    
            font-size: 4em;
            
            animation: Go_123 ease-in-out 4.8s;
            animation-iteration-count: 1;
            display: inline-block;
        
            color: rgb(255, 213, 176);
            text-shadow: 0px 0px 20px rgb(255, 221, 185);
        transform: translate( 0px , -840px ) scale( 1.3 , 1.3 ); `;
    
    
    
    
            I321_GO_Text.textContent = `3`;


            ttt.style.background = `url(Image/MGI5.gif) center / 40% auto repeat fixed`;


            ttt.style.boxShadow = `0px 0px 40px rgb(255, 0, 0 , 0.446 )`;
     


            ttt.style.border = `3px double rgb(0, 0, 0)`;
     
     
            setTimeout(() => {
     
             I321_GO_Text.textContent = `2`;

            ttt.style.background = `url(Image/MGI3.gif) center / 33.33% auto repeat fixed`;


            ttt.style.boxShadow = `0px 0px 50px rgba(86, 0, 0, 0.746) , 0px 0px 50px rgba(234, 255, 0, 0.145)`;



            ttt.style.border = `3px double rgb(0, 0, 0)`;
     
     
     
     
             setTimeout(() => {
     
                 I321_GO_Text.textContent = `1`;


                 ttt.style.background = `url(Image/MGI4.gif) center / 30% auto repeat fixed`;


                 ttt.style.boxShadow = `0px 0px 50px rgb(255, 0, 106 , 0.446 )`;



                 ttt.style.border = `3px double rgb(0, 0, 0)`;


                 setTimeout(() => {
     
                    I321_GO_Text.textContent = ``;


            ttt.style.background = `url(Image/4cb4290f3bb50bc73347bb8f29bad7cb.gif) center / 35% auto repeat fixed`;


            ttt.style.boxShadow = `0px 0px 55px rgba(86, 0, 0, 0.746)`;
                     


            ttt.style.border = `3px double rgb(0, 0, 0)`;
                        }, 1000);

                 
    
    
                     
                     

                         


                        
     
     
                 
                 
                    
     
     
             
                }, 1000);
     
     
     
     
         
            }, 1000);
     
     
     
     
     
         }, 500);
    
         



    }














    




    

   }



   
   
   let I321_GO_Text = document.getElementById("I321_GO_Text");

   let O1 = document.getElementById("O1");
   let O2 = document.getElementById("O2");
   let O3 = document.getElementById("O3");
   let O4 = document.getElementById("O4");
   let O5 = document.getElementById("O5");
   let O6 = document.getElementById("O6");
   let O7 = document.getElementById("O7");
   let O8 = document.getElementById("O8");
   let O9 = document.getElementById("O9");

   let X1 = document.getElementById("X1");
   let X2 = document.getElementById("X2");
   let X3 = document.getElementById("X3");
   let X4 = document.getElementById("X4");
   let X5 = document.getElementById("X5");
   let X6 = document.getElementById("X6");
   let X7 = document.getElementById("X7");
   let X8 = document.getElementById("X8");
   let X9 = document.getElementById("X9");





   


   let ttt_X_1 = document.getElementById("ttt_X_1");
   let ttt_X_2 = document.getElementById("ttt_X_2");
   let ttt_X_3 = document.getElementById("ttt_X_3");
   let ttt_X_4 = document.getElementById("ttt_X_4");
   let ttt_X_5 = document.getElementById("ttt_X_5");
   let ttt_X_6 = document.getElementById("ttt_X_6");
   let ttt_X_7 = document.getElementById("ttt_X_7");
   let ttt_X_8 = document.getElementById("ttt_X_8");
   let ttt_X_9 = document.getElementById("ttt_X_9");







   


   let ttt_O_1 = document.getElementById("ttt_O_1");
   let ttt_O_2 = document.getElementById("ttt_O_2");
   let ttt_O_3 = document.getElementById("ttt_O_3");
   let ttt_O_4 = document.getElementById("ttt_O_4");
   let ttt_O_5 = document.getElementById("ttt_O_5");
   let ttt_O_6 = document.getElementById("ttt_O_6");
   let ttt_O_7 = document.getElementById("ttt_O_7");
   let ttt_O_8 = document.getElementById("ttt_O_8");
   let ttt_O_9 = document.getElementById("ttt_O_9");








   



let ttt_1 = document.getElementById("ttt_1");
   let ttt_2 = document.getElementById("ttt_2");
   let ttt_3 = document.getElementById("ttt_3");
   let ttt_4 = document.getElementById("ttt_4");
   let ttt_5 = document.getElementById("ttt_5");
   let ttt_6 = document.getElementById("ttt_6");
   let ttt_7 = document.getElementById("ttt_7");
   let ttt_8 = document.getElementById("ttt_8");
   let ttt_9 = document.getElementById("ttt_9");







   let TTT_MAIN = document.getElementById("TTT_MAIN");



   let TTT_sounds = document.getElementById("TTT_sounds");











let clicked_ttt = false;


let clicked_ttt_1 = false;
let clicked_ttt_2 = false;
let clicked_ttt_3 = false;
let clicked_ttt_4 = false;
let clicked_ttt_5 = false;
let clicked_ttt_6 = false;
let clicked_ttt_7 = false;
let clicked_ttt_8 = false;
let clicked_ttt_9 = false;



let O_or_X = 0;

let O_or_X_times = 0;


let who_WINS = [];
let who_wins = [];













const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);













const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);










    let DRAW = 0;










    


   
   function _ttt_1_() { if( !clicked_ttt ) {


    
    





    ttt_O_1.style.opacity = `1`;


    who_wins.push(1);
    
    






    

        ttt_X_1.style.opacity = `0`;

        

        O_or_X_times++;



















   clicked_ttt = true


O_or_X = 1;


}



else if( clicked_ttt  &&  O_or_X !== 1  &&  !clicked_ttt_1 ) {


    


    


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_X_1.style.opacity = `1`;
    
    who_WINS.push(1);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="55px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}




    
}






else{

    DRAW++;
}























}




else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_X_1.style.opacity = `0`;    
            ttt_O_1.style.opacity = `1`;
            
    who_wins.push(1);
    
    
            



    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}






















}





    clicked_ttt_1 = true;

    


if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

}}



















    
    function _ttt_2_() { if( !clicked_ttt ) {






                    ttt_O_2.style.opacity = `1`;


                    who_wins.push(2);
                    
                    






                    

                        ttt_X_2.style.opacity = `0`;

                        

                        O_or_X_times++;


                    

                                        


        

        
    
                






                    clicked_ttt = true
                
                
                O_or_X = 2;
            
            
            }
                
                
                
                else if( clicked_ttt  &&  O_or_X !== 2  &&  !clicked_ttt_2 ) {


                    
                    


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_X_2.style.opacity = `1`;
    
    who_WINS.push(2);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="55px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}




else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_X_2.style.opacity = `0`;    
            ttt_O_2.style.opacity = `1`;
            
    who_wins.push(2);
    
    
            



    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_2 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

                }}


















                

        
        function _ttt_3_() { if( !clicked_ttt ) {






    ttt_O_3.style.opacity = `1`;


    who_wins.push(3);
    
    






    

        ttt_X_3.style.opacity = `0`;

        

        O_or_X_times++;




                                        


            

            
        




    

            clicked_ttt = true
        
        
        O_or_X = 3;
    
    
    }
        
        
        
        else if( clicked_ttt  &&  O_or_X !== 3  &&  !clicked_ttt_3 ) {


            
            


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_X_3.style.opacity = `1`;
    
    who_WINS.push(3);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="55px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}




else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_X_3.style.opacity = `0`;    
            ttt_O_3.style.opacity = `1`;
            
    who_wins.push(3);
    
    
            



    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_3 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

        }}




















            
            function _ttt_4_() { if( !clicked_ttt ) {






    ttt_O_4.style.opacity = `1`;


    who_wins.push(4);
    
    






    

        ttt_X_4.style.opacity = `0`;

        

        O_or_X_times++;



                                        


                

                
            

                                



        

                                    clicked_ttt = true
                                
                                
                                O_or_X = 4;
                            
                            
                            }
                                
                                
                                
                                else if( clicked_ttt  &&  O_or_X !== 4  &&  !clicked_ttt_4 ) {


                                    
                                    


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_X_4.style.opacity = `1`;
    
    who_WINS.push(4);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="55px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}




else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_X_4.style.opacity = `0`;    
            ttt_O_4.style.opacity = `1`;
            
    who_wins.push(4);
    
    
            



    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_4 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

                                }}



















                
                function _ttt_5_() { if( !clicked_ttt ) {






    ttt_O_5.style.opacity = `1`;


    who_wins.push(5);
    
    






    

        ttt_X_5.style.opacity = `0`;

        

        O_or_X_times++;




                                        


                    

                   
                


                


            

                    clicked_ttt = true
                
                
                O_or_X = 5;
            
            
            }
                
                
                
                else if( clicked_ttt  &&  O_or_X !== 5  &&  !clicked_ttt_5 ) {


                    
                    


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_X_5.style.opacity = `1`;
    
    who_WINS.push(5);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="55px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}





else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_X_5.style.opacity = `0`;    
            ttt_O_5.style.opacity = `1`;
            
    who_wins.push(5);
    
    
            



    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_5 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

                }}




















                    
                    function _ttt_6_() { if( !clicked_ttt ) {






    ttt_O_6.style.opacity = `1`;


    who_wins.push(6);
    
    






    

        ttt_X_6.style.opacity = `0`;

        

        O_or_X_times++;



                                        


                        

                       
                    



                                                

                

                                                    clicked_ttt = true
                                                
                                                
                                                O_or_X = 6;
                                            
                                            
                                            }
                                                
                                                
                                                
                                                else if( clicked_ttt  &&  O_or_X !== 6  &&  !clicked_ttt_6 ) {


                                                    
                                                    


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_X_6.style.opacity = `1`;
    
    who_WINS.push(6);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="55px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}




else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_X_6.style.opacity = `0`;    
            ttt_O_6.style.opacity = `1`;

    who_wins.push(6);
    
    




    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_6 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

                                                }}






















                        
                        function _ttt_7_() { if( !clicked_ttt ) {






    ttt_O_7.style.opacity = `1`;


    who_wins.push(7);
    
    






    

        ttt_X_7.style.opacity = `0`;

        

        O_or_X_times++;




                                        


                            

                           
                        


                        


                    

                            clicked_ttt = true
                        
                        
                        O_or_X = 7;
                    
                    
                    }
                        
                        
                        
                        else if( clicked_ttt  &&  O_or_X !== 7  &&  !clicked_ttt_7 ) {


                            
                            


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_X_7.style.opacity = `1`;

    who_WINS.push(7);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="55px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}





else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_X_7.style.opacity = `0`;    
            ttt_O_7.style.opacity = `1`;

    who_wins.push(7);
    
    




    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_7 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

                        }}























                            
                            function _ttt_8_() { if( !clicked_ttt ) {






    ttt_O_8.style.opacity = `1`;


    who_wins.push(8);
    
    






    

        ttt_X_8.style.opacity = `0`;

        

        O_or_X_times++;


                                        


                                

                               
                            

                                                                


                        

                                                                    clicked_ttt = true
                                                                
                                                                
                                                                O_or_X = 8;
                                                            
                                                            
                                                            }
                                                                
                                                                
                                                                
                                                                else if( clicked_ttt  &&  O_or_X !== 8  &&  !clicked_ttt_8 ) {


                                                                    
                                                                    


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_X_8.style.opacity = `1`;

    who_WINS.push(8);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="55px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}




else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_X_8.style.opacity = `0`;    
            ttt_O_8.style.opacity = `1`;

    who_wins.push(8);
    
    




    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_8 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

                                                                }}























                                
                                function _ttt_9_() { if( !clicked_ttt ) {






    ttt_O_9.style.opacity = `1`;


    who_wins.push(9);
    
    






    

        ttt_X_9.style.opacity = `0`;

        

        O_or_X_times++;


                                        


                                    

                                   
                                




                            

                                    clicked_ttt = true
                                
                                
                                O_or_X = 9;
                            
                            
                            }
                                
                                
                                
                                else if( clicked_ttt  &&  O_or_X !== 9  &&  !clicked_ttt_9 ) {


                                    
                                    


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_X_9.style.opacity = `1`;

    who_WINS.push(9);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="55px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}





else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_X_9.style.opacity = `0`;    
            ttt_O_9.style.opacity = `1`;

    who_wins.push(9);
    
    




    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_9 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

                                }}






                                





















                                        //dfvvedfovijknjdibvfnsdobmfdikbgmflok





















                                
   
   function _ttt_1_2() { if( !clicked_ttt ) {


    
    





    ttt_X_1.style.opacity = `1`;


    who_wins.push(1);
    
    






    

        ttt_O_1.style.opacity = `0`;

        

        O_or_X_times++;



















   clicked_ttt = true


O_or_X = 1;


}



else if( clicked_ttt  &&  O_or_X !== 1  &&  !clicked_ttt_1 ) {


    


    


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_O_1.style.opacity = `1`;
    
    who_WINS.push(1);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="55px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}




else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_O_1.style.opacity = `0`;    
            ttt_X_1.style.opacity = `1`;
            
    who_wins.push(1);
    
    
            



    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="50px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}





    clicked_ttt_1 = true;

    


if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

}}



















    
    function _ttt_2_2() { if( !clicked_ttt ) {






                    ttt_X_2.style.opacity = `1`;


                    who_wins.push(2);
                    
                    






                    

                        ttt_O_2.style.opacity = `0`;

                        

                        O_or_X_times++;


                    

                                        


        

        
    
                






                    clicked_ttt = true
                
                
                O_or_X = 2;
            
            
            }
                
                
                
                else if( clicked_ttt  &&  O_or_X !== 2  &&  !clicked_ttt_2 ) {


                    
                    


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_O_2.style.opacity = `1`;
    
    who_WINS.push(2);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="55px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}




else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_O_2.style.opacity = `0`;    
            ttt_X_2.style.opacity = `1`;
            
    who_wins.push(2);
    
    
            



    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="50px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_2 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

                }}


















                

        
        function _ttt_3_2() { if( !clicked_ttt ) {






    ttt_X_3.style.opacity = `1`;


    who_wins.push(3);
    
    






    

        ttt_O_3.style.opacity = `0`;

        

        O_or_X_times++;




                                        


            

            
        




    

            clicked_ttt = true
        
        
        O_or_X = 3;
    
    
    }
        
        
        
        else if( clicked_ttt  &&  O_or_X !== 3  &&  !clicked_ttt_3 ) {


            
            


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_O_3.style.opacity = `1`;
    
    who_WINS.push(3);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="55px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}




else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_O_3.style.opacity = `0`;    
            ttt_X_3.style.opacity = `1`;
            
    who_wins.push(3);
    
    
            



    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="50px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_3 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

        }}




















            
            function _ttt_4_2() { if( !clicked_ttt ) {






    ttt_X_4.style.opacity = `1`;


    who_wins.push(4);
    
    






    

        ttt_O_4.style.opacity = `0`;

        

        O_or_X_times++;



                                        


                

                
            

                                



        

                                    clicked_ttt = true
                                
                                
                                O_or_X = 4;
                            
                            
                            }
                                
                                
                                
                                else if( clicked_ttt  &&  O_or_X !== 4  &&  !clicked_ttt_4 ) {


                                    
                                    


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_O_4.style.opacity = `1`;
    
    who_WINS.push(4);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="55px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}




else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_O_4.style.opacity = `0`;    
            ttt_X_4.style.opacity = `1`;
            
    who_wins.push(4);
    
    
            



    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="50px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_4 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

                                }}



















                
                function _ttt_5_2() { if( !clicked_ttt ) {






    ttt_X_5.style.opacity = `1`;


    who_wins.push(5);
    
    






    

        ttt_O_5.style.opacity = `0`;

        

        O_or_X_times++;




                                        


                    

                   
                


                


            

                    clicked_ttt = true
                
                
                O_or_X = 5;
            
            
            }
                
                
                
                else if( clicked_ttt  &&  O_or_X !== 5  &&  !clicked_ttt_5 ) {


                    
                    


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_O_5.style.opacity = `1`;
    
    who_WINS.push(5);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="55px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}





else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_O_5.style.opacity = `0`;    
            ttt_X_5.style.opacity = `1`;
            
    who_wins.push(5);
    
    
            



    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="50px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_5 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

                }}




















                    
                    function _ttt_6_2() { if( !clicked_ttt ) {






    ttt_X_6.style.opacity = `1`;


    who_wins.push(6);
    
    






    

        ttt_O_6.style.opacity = `0`;

        

        O_or_X_times++;



                                        


                        

                       
                    



                                                

                

                                                    clicked_ttt = true
                                                
                                                
                                                O_or_X = 6;
                                            
                                            
                                            }
                                                
                                                
                                                
                                                else if( clicked_ttt  &&  O_or_X !== 6  &&  !clicked_ttt_6 ) {


                                                    
                                                    


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_O_6.style.opacity = `1`;
    
    who_WINS.push(6);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="55px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}




else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_O_6.style.opacity = `0`;    
            ttt_X_6.style.opacity = `1`;

    who_wins.push(6);
    
    




    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="50px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_6 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

                                                }}






















                        
                        function _ttt_7_2() { if( !clicked_ttt ) {






    ttt_X_7.style.opacity = `1`;


    who_wins.push(7);
    
    






    

        ttt_O_7.style.opacity = `0`;

        

        O_or_X_times++;




                                        


                            

                           
                        


                        


                    

                            clicked_ttt = true
                        
                        
                        O_or_X = 7;
                    
                    
                    }
                        
                        
                        
                        else if( clicked_ttt  &&  O_or_X !== 7  &&  !clicked_ttt_7 ) {


                            
                            


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_O_7.style.opacity = `1`;

    who_WINS.push(7);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="55px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}





else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_O_7.style.opacity = `0`;    
            ttt_X_7.style.opacity = `1`;

    who_wins.push(7);
    
    




    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="50px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_7 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

                        }}























                            
                            function _ttt_8_2() { if( !clicked_ttt ) {






    ttt_X_8.style.opacity = `1`;


    who_wins.push(8);
    
    






    

        ttt_O_8.style.opacity = `0`;

        

        O_or_X_times++;


                                        


                                

                               
                            

                                                                


                        

                                                                    clicked_ttt = true
                                                                
                                                                
                                                                O_or_X = 8;
                                                            
                                                            
                                                            }
                                                                
                                                                
                                                                
                                                                else if( clicked_ttt  &&  O_or_X !== 8  &&  !clicked_ttt_8 ) {


                                                                    
                                                                    


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_O_8.style.opacity = `1`;

    who_WINS.push(8);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="55px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}




else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_O_8.style.opacity = `0`;    
            ttt_X_8.style.opacity = `1`;

    who_wins.push(8);
    
    




    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="50px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_8 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

                                                                }}























                                
                                function _ttt_9_2() { if( !clicked_ttt ) {






    ttt_X_9.style.opacity = `1`;


    who_wins.push(9);
    
    






    

        ttt_O_9.style.opacity = `0`;

        

        O_or_X_times++;


                                        


                                    

                                   
                                




                            

                                    clicked_ttt = true
                                
                                
                                O_or_X = 9;
                            
                            
                            }
                                
                                
                                
                                else if( clicked_ttt  &&  O_or_X !== 9  &&  !clicked_ttt_9 ) {


                                    
                                    


    
O_or_X_times++;



if ( O_or_X_times > 0  &&  O_or_X_times % 2 === 0 ) {



    ttt_O_9.style.opacity = `1`;

    who_WINS.push(9);
    
    




    



const Win_1_X = who_WINS.includes(1)  &&  who_WINS.includes(2)  &&  who_WINS.includes(3);

const Win_2_X = who_WINS.includes(4)  &&  who_WINS.includes(5)  &&  who_WINS.includes(6);

const Win_3_X = who_WINS.includes(7)  &&  who_WINS.includes(8)  &&  who_WINS.includes(9);



const Win_4_X = who_WINS.includes(1)  &&  who_WINS.includes(4)  &&  who_WINS.includes(7);

const Win_5_X = who_WINS.includes(2)  &&  who_WINS.includes(5)  &&  who_WINS.includes(8);

const Win_6_X = who_WINS.includes(3)  &&  who_WINS.includes(6)  &&  who_WINS.includes(9);



const Win_7_X = who_WINS.includes(1)  &&  who_WINS.includes(5)  &&  who_WINS.includes(9);

const Win_8_X = who_WINS.includes(3)  &&  who_WINS.includes(5)  &&  who_WINS.includes(7);





if ( Win_1_X || Win_2_X || Win_3_X || Win_4_X || Win_5_X || Win_6_X || Win_7_X || Win_8_X ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="O_WON"> <div><img src="Image/O1.gif" alt="" width="55px" id="O" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_2.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_2.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}









else{

    DRAW++;
}




















}





else if ( O_or_X_times > 0  &&  O_or_X_times % 2 !== 0 ) {

        ttt_O_9.style.opacity = `0`;    
            ttt_X_9.style.opacity = `1`;

    who_wins.push(9);
    
    




    





const Win_1_O = who_wins.includes(1)  &&  who_wins.includes(2)  &&  who_wins.includes(3);

    const Win_2_O = who_wins.includes(4)  &&  who_wins.includes(5)  &&  who_wins.includes(6);
    
    const Win_3_O = who_wins.includes(7)  &&  who_wins.includes(8)  &&  who_wins.includes(9);
    
    
    
    const Win_4_O = who_wins.includes(1)  &&  who_wins.includes(4)  &&  who_wins.includes(7);
    
    const Win_5_O = who_wins.includes(2)  &&  who_wins.includes(5)  &&  who_wins.includes(8);
    
    const Win_6_O = who_wins.includes(3)  &&  who_wins.includes(6)  &&  who_wins.includes(9);
    
    
    
    const Win_7_O = who_wins.includes(1)  &&  who_wins.includes(5)  &&  who_wins.includes(9);
    
    const Win_8_O = who_wins.includes(3)  &&  who_wins.includes(5)  &&  who_wins.includes(7);





    if ( Win_1_O || Win_2_O || Win_3_O || Win_4_O || Win_5_O || Win_6_O || Win_7_O || Win_8_O ) {

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {

    TTT_MAIN.innerHTML = ``;

    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="X_WON"> <div><img src="Image/X2.webp" alt="" width="50px" id="X" onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"> ( ${_Name_.value.trim().slice( 0 , 1 ).toUpperCase() + _Name_.value.trim().slice( 1 , 6 ).toLowerCase()}... ) WON THE GAME</h1>`;
        
        ttt_won = true;

        
     }










if ( ttt_won ) {



    TTT_sounds.innerHTML = ``;



    setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/fbi-open-up-sfx.mp3" controls autoplay></audio>`;                     
                        

}, 10000);


    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>`;                     
                        

}, 500);    



}

    
}




else{

    DRAW++;
}
























}

    clicked_ttt_9 = true;

    




if (  DRAW % 8 === 0 ){




 
  







 


    TTT_sounds = document.getElementById("TTT_sounds");











 clicked_ttt = false;


 clicked_ttt_1 = false;
 clicked_ttt_2 = false;
 clicked_ttt_3 = false;
 clicked_ttt_4 = false;
 clicked_ttt_5 = false;
 clicked_ttt_6 = false;
 clicked_ttt_7 = false;
 clicked_ttt_8 = false;
 clicked_ttt_9 = false;



 O_or_X = 0;

 O_or_X_times = 0;


 who_WINS = [];
 who_wins = [];


 let sound = false;


        

let before_sounds = true;

let ttt_won = false;


     



if ( !ttt_won ) {


    before_sounds = false;
}






if ( !before_sounds ) {

        ttt.innerHTML = `<h1 id="DRAW"> <div><img src="Image/O1.gif" alt="" width="50px" id="O" onclick="O_Click()">
        <img src="Image/X2.webp" alt="" width="55px" id="X" onclick="X_Click()"> Draw!!</h1>
    
    
`;

TTT_MAIN.innerHTML = `<div id="O1"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O2"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O3"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O4"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O5"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O6"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O7"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O8"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="O9"><img src="Image/O1.gif" alt="" width="70px" id="ttt_O_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    
    
    <div id="X1">        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_1"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X2">            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_2"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X3">                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_3"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X4">                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_4"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X5">                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_5"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X6">                            <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_6"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X7">                                <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_7"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X8">                                    <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_8"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    <div id="X9">                                        <img src="Image/X2.webp" alt="" width="95px" id="ttt_X_9"  onmouseover="document.getElementById('Death').play()" onmouseout="document.getElementById('Death').pause()"></div>
    
    `;





    



    
  
        
        sound = true;
        
     }










if ( sound ) {



    TTT_sounds.innerHTML = ``;





    





setTimeout(() => {
     
                        
TTT_sounds.innerHTML = `<audio src="Sound/universfield-game-over-deep-male-voice-clip-352695.mp3" controls autoplay></audio>

<audio src="Sound/The_Whistle_Of_Death_Puss_In_Boots_2-646228-mobiles24.mp3" id="Death"></audio>`;                     
                        

}, 500);    



}

}



    

                                }}










































                                















































                                




let mgi = 10;

let MGI_num = 0;

let random_mgi = `1234567890`;


let AC = document.getElementById("AC");
let SSJ = document.getElementById("SSJ");






function Memory_Game_Img() {



    const MGI = document.getElementById("Memory_game_img" + MGI_num);

    
    const mgi_random = Math.floor( Math.random() * ( mgi + 1 )  );

   
   const mgi_num= random_mgi[mgi_random];


       console.log(mgi_num);



   MGI.style.mixBlendMode = `normal`;
   
   MGI.style.pointerEvents = `none`;

   MGI.innerHTML = `<img src="Image/MGI${mgi_num}.gif" alt="" width="150px" height="150px" class="memory_game_img" id="memory_game_img${MGI_num}">`;


   
random_mgi =  random_mgi.replaceAll( `${mgi_num}` , `` );

       

   console.log(random_mgi);


           
   if ( mgi_num <= 9 && mgi_num >= 0 ) {

       if ( mgi_num == 1 ) {

           MGI.style.cssText = `box-shadow: 0px 0px 30px rgba(0, 98, 255, 0.724);
           
           
   
   animation: flip ease-in-out 3s;
   animation-iteration-count: 1;
   transition: 1s;

   `;


   setTimeout(() => {

       MGI.style.boxShadow = `0px 0px 30px black`;
       
   }, 2800 );

   setTimeout(() => {

       MGI.innerHTML = ``;

       MGI.style.cssText = `
           
   pointer-events: none;
   
   animation: flip2 ease-in-out 1s;
   animation-iteration-count: 1;
   transition: 1s;
   
   mix-blend-mode: normal;`;


   }, 2900);
   }

   
   
   
   
   
   else if ( mgi_num == 2 ) {

       MGI.style.cssText = `box-shadow: 0px 0px 30px rgb(219, 231, 255);
       
       
   
   animation: flip ease-in-out 3s;
   animation-iteration-count: 1;
   transition: 1s;

   `;


   setTimeout(() => {

       MGI.style.boxShadow = `0px 0px 30px black`;
       
   }, 2800 );

   setTimeout(() => {

       MGI.innerHTML = ``;

       MGI.style.cssText = `
           
   pointer-events: none;
   
   animation: flip2 ease-in-out 1s;
   animation-iteration-count: 1;
   transition: 1s;
   
   mix-blend-mode: normal;`;


   }, 2900);
}






else if ( mgi_num == 3 ) {

   MGI.style.cssText = `box-shadow: 0px 0px 30px rgb(255, 12, 12);
   
   
   
   animation: flip ease-in-out 3s;
   animation-iteration-count: 1;
   transition: 1s;

   `;


   setTimeout(() => {

       MGI.style.boxShadow = `0px 0px 30px black`;
       
   }, 2800 );

   setTimeout(() => {

       MGI.innerHTML = ``;

       MGI.style.cssText = `
           
   pointer-events: none;
   
   animation: flip2 ease-in-out 1s;
   animation-iteration-count: 1;
   transition: 1s;
   
   mix-blend-mode: normal;`;


   }, 2900);
}






else if ( mgi_num == 4 ) {

   MGI.style.cssText = `box-shadow: 0px 0px 30px rgb(255, 31, 110);
   
   
   
   animation: flip ease-in-out 3s;
   animation-iteration-count: 1;
   transition: 1s;

   `;

   SSJ.play();


   setTimeout(() => {

       MGI.style.boxShadow = `0px 0px 30px black`;
       
   }, 2800 );

   setTimeout(() => {

       MGI.innerHTML = ``;

       MGI.style.cssText = `
           
   pointer-events: none;
   
   animation: flip2 ease-in-out 1s;
   animation-iteration-count: 1;
   transition: 1s;
   
   mix-blend-mode: normal;`;



   setTimeout(() => {

   SSJ.pause();
    
    
}, 1000 );


   }, 2900);
}






else if ( mgi_num == 5 ) {

   MGI.style.cssText = `box-shadow: 0px 0px 30px rgba(192, 0, 0, 0.700);
   
   
   
   animation: flip ease-in-out 3s;
   animation-iteration-count: 1;
   transition: 1s;

   `;


   setTimeout(() => {

       MGI.style.boxShadow = `0px 0px 30px black`;
       
   }, 2800 );

   setTimeout(() => {

       MGI.innerHTML = ``;

       MGI.style.cssText = `
           
   pointer-events: none;
   
   animation: flip2 ease-in-out 1s;
   animation-iteration-count: 1;
   transition: 1s;
   
   mix-blend-mode: normal;`;


   }, 2900);
}






else if ( mgi_num == 6 ) {

   MGI.style.cssText = `box-shadow: 0px 0px 30px rgba(149, 149, 149, 0.722);
   
   
   
   animation: flip ease-in-out 3s;
   animation-iteration-count: 1;
   transition: 1s;

   `;


   setTimeout(() => {

       MGI.style.boxShadow = `0px 0px 30px black`;
       
   }, 2800 );

   setTimeout(() => {

       MGI.innerHTML = ``;

       MGI.style.cssText = `
           
   pointer-events: none;
   
   animation: flip2 ease-in-out 1s;
   animation-iteration-count: 1;
   transition: 1s;
   
   mix-blend-mode: normal;`;


   }, 2900);
}






else if ( mgi_num == 7 ) {

   MGI.style.cssText = `box-shadow: 0px 0px 30px rgba(255, 255, 255, 0.722);
   
   
   
   animation: flip ease-in-out 3s;
   animation-iteration-count: 1;
   transition: 1s;

   `;


   setTimeout(() => {

       MGI.style.boxShadow = `0px 0px 30px black`;
       
   }, 2800 );

   setTimeout(() => {

       MGI.innerHTML = ``;

       MGI.style.cssText = `
           
   pointer-events: none;
   
   animation: flip2 ease-in-out 1s;
   animation-iteration-count: 1;
   transition: 1s;
   
   mix-blend-mode: normal;`;


   }, 2900);
}






else if ( mgi_num == 8 ) {

   MGI.style.cssText = `box-shadow: 0px 0px 30px rgba(219, 161, 37, 0.800);
   
   
   
   animation: flip ease-in-out 3s;
   animation-iteration-count: 1;
   transition: 1s;

   `;


   setTimeout(() => {

       MGI.style.boxShadow = `0px 0px 30px black`;
       
   }, 2800 );

   setTimeout(() => {

       MGI.innerHTML = ``;

       MGI.style.cssText = `
           
   pointer-events: none;
   
   animation: flip2 ease-in-out 1s;
   animation-iteration-count: 1;
   transition: 1s;
   
   mix-blend-mode: normal;`;


   }, 2900);
}






else if ( mgi_num == 9 ) {

   MGI.style.cssText = `box-shadow: 0px 0px 30px rgb(151, 144, 144);
   
   
   
   animation: flip ease-in-out 3s;
   animation-iteration-count: 1;
   transition: 1s;

   `;

   AC.play();


   setTimeout(() => {

       MGI.style.boxShadow = `0px 0px 30px black`;
       
   }, 2800 );

   setTimeout(() => {

       MGI.innerHTML = ``;

       MGI.style.cssText = `
           
   pointer-events: none;
   
   animation: flip2 ease-in-out 1s;
   animation-iteration-count: 1;
   transition: 1s;
   
   mix-blend-mode: normal;`;



   setTimeout(() => {

    AC.pause();
    
}, 800 );


   }, 2900);
}






else if ( mgi_num == 0 ) {

   MGI.style.cssText = `box-shadow: 0px 0px 30px rgba(163, 0, 0, 0.922);
   
   
   
   animation: flip ease-in-out 3s;
   animation-iteration-count: 1;
   transition: 1s;

   `;


   setTimeout(() => {

       MGI.style.boxShadow = `0px 0px 30px black`;
       
   }, 2800 );

   setTimeout(() => {

       MGI.innerHTML = ``;

       MGI.style.cssText = `
           
   pointer-events: none;
   
   animation: flip2 ease-in-out 1s;
   animation-iteration-count: 1;
   transition: 1s;
   
   mix-blend-mode: normal;`;


   }, 2900);
   
}

   }


}















function Memory_Game_Img1() {

    mgi--;

    MGI_num = 1;

    Memory_Game_Img();
}







    
    
function Memory_Game_Img2() {

    mgi--;

    MGI_num = 2;

    Memory_Game_Img();
}







    
    
function Memory_Game_Img3() {
        
    mgi--;

    MGI_num = 3;

    Memory_Game_Img();
}







    
    
function Memory_Game_Img4() {
            
    mgi--;

    MGI_num = 4;

    Memory_Game_Img();
}







    
    
function Memory_Game_Img5() {
                
    mgi--;

    MGI_num = 5;

    Memory_Game_Img();
}







    
    
function Memory_Game_Img6() {
                    
    mgi--;

    MGI_num = 6;

    Memory_Game_Img();
}







    
    
function Memory_Game_Img7() {
                        
    mgi--;

    MGI_num = 7;

    Memory_Game_Img();
}







    
    
function Memory_Game_Img8() {
                                
    mgi--;

    MGI_num = 8;

    Memory_Game_Img();
}







    
    
 function Memory_Game_Img9() {
                                    
    mgi--;

    MGI_num = 9;

    Memory_Game_Img();
}







    
    
function Memory_Game_Img10() {
                                        
    mgi--;

    MGI_num = 10;

    Memory_Game_Img();
}



    



                            








    

        



    

   
    

























































































/*




let loggedin = window.prompt(`Are You Logged in??`);

let firstName2 = loggedin.trim().slice( 0 , 5).slice( 0 , 1).toUpperCase() + loggedin.trim().slice( 0 , 5).slice( 1 ).toLowerCase();

console.log(`"${firstName2}"`);console.log(``);

if( firstName2 === "No"  || firstName2 === "Nope" || firstName2 === "Na" || firstName2 === "Nah" || firstName2 === "Nahh" || firstName2 === "Yesn't" || firstName2 === "Niet"  ){





let username;

let password;



do{

    username = window.prompt(`Enter your username`);
    
    password = window.prompt(`Enter your password`);


    if( username === "Hagu123"  &&  password === "Hagu" ){

        console.log(` Your Majesty , Welcome... `);

        loggedin = true;
}

else if( username === ``  ||  username === "null"    &&    password === ``  ||  password === `null` ){

    console.log(` Go away you PEASENT , I'm loyal to my Master... `);
}





else{

    console.log(` Go away you PEASENT , I'm loyal to my Master... `);

    loggedin = false;
}

}while(!loggedin)



}


















else if( firstName2 === "Yes"  || firstName2 === "Yup" || firstName2 === "Yep" || firstName2 === "Yap" || firstName2 === "Yeah" || firstName2 === "Ya" || firstName2 === "Yaa"  ){

    console.log(` Okay...Your Majesty... `);
}







else{

    console.log(` Are you autistic?? `);

    loggedin = window.prompt(`Are You Logged in??`);
}



*/













































