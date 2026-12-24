window.onload= Function()
{
     var minutes="00";
     var seconds="00";
     var milliseconds="00";
     var appendminutes = document.getElementById("minutes");
     var appendseconds = document.getElementById("seconds");
     var appendmilliseconds = document.getElementById("milliseconds");

     var startbutton = document.getElementById("Start");
     var stopbutton = document.getElementById("Stop");
     var resetbutton = document.getElementById("Reset");
     var interval;

     startbutton.onclick = function()
     {
        clearInterval(interval);
        interval= setInterval(starttimer,10);
     }
     function starttimer()
     {
     milliseconds++;
     if (milliseconds<=9)
        {
            appendmilliseconds.innerHTML="0" + milliseconds;
        }   
        else
       {
       appendmilliseconds.innerHTML = milliseconds;
        }
        if (milliseconds>99)
        {
            seconds++;
            appendseconds.innerHTML= seconds;
            milliseconds=0;
            appendmilliseconds.innerHTML="00";
        }
        if (seconds>59)
        {
            minutes++;
            appendminutes.innerHTML=minutes;
            appendseconds.innerHTML="00";
            seconds="00";
        }
     }
     
     stopbutton.onclick = function()
     {
        clearInterval(interval);
     }
      resetbutton.onclick = function()
     {
        clearInterval(interval);
        appendminutes.innerHTML="00";
        appendseconds.innerHTML="00";
        appendmilliseconds.innerHTML="00";
        milliseconds="0";
        seconds="0";
        minutes="0";
     }
}