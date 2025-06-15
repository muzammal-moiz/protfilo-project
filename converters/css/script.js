 // *************** Km to Meter *****************
 function convertKm(){
    var Km = document.getElementById('KmInput').value;
         let M = Km*1000;
          document.getElementById('meter').value = M +" meters";
        // document.getElementById('meter').value= '${M} meters';
   }

  // *************** Meter to Km ***************** 
  function convertMk(){
    var M = document.getElementById("MInput").value;
     let Km = M/1000;
     document.getElementById("Km").value = Km + " kilometers";
  } 

 // *************** Km to miles ***************** 

  function convertKmiles(){
    var KM = document.getElementById("KmilesInput").value;
      let m =KM*0.621371;
      document.getElementById("miles").value = m + " miles";
  } 

  // *************** Km to miles ***************** 

  function convertFI(){
    var KM = document.getElementById("feet").value;
      let m =KM*12;
      document.getElementById("inches").value = m + " inches";
  } 


  function convertIF(){
    var IF = document.getElementById("Inches").value;
      let F =IF/12;
      document.getElementById("Feet").value = F + " Feet";
  } 

  function convertCM(){
    var CM = document.getElementById("Centimetre").value;
      let C =CM*10;
      document.getElementById("millimetre").value = C + " millimetre";
  } 
    
    