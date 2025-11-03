const checkPassword = () => {

  const email = document.getElementById('exampleInputEmail1').value;

  const password = document.getElementById('exampleInputPassword1').value;


  if(password == ''){

    alert("Your password is empty");

    return
  
  } else if(password !='') {

  let score = 0;
    
   document.getElementById('alerts').style.display = "block"; 
  //Length

  if(password.length >= 8){

    score++;

    document.getElementById("length").className = "alert alert-success alert-dismissible fade show mt-3";

    document.getElementById("length-msg").innerHTML = "<p>✅ Your password length is more than 8 characters</p>";

  } else{

   

    document.getElementById("length").className = "alert alert-danger alert-dismissible fade show mt-3";

    document.getElementById("length-msg").innerHTML = "<p>❌Your password length is less than 8 characters</p>";

  }

  //At least one upper case 

  let hasOneUppChar = false;

  for(let i = 0; i < password.length; i++){

    if(password[i] >= 'A' && password[i] <= 'Z'){

    hasOneUppChar = true;

    break;

    }

  }

  if(hasOneUppChar){

    score++;
  
    document.getElementById("upper").className = "alert alert-success alert-dismissible fade show mt-3";

    document.getElementById("upper-msg").innerHTML = "<p>✅ 1 Upper case character </p>";

  }else{



    document.getElementById("upper").className = "alert alert-danger alert-dismissible fade show mt-3";

    document.getElementById("upper-msg").innerHTML = "<p>❌ 0 Upper case character </p>";

  }

  

  //At least one special character

    const specialChar = [
    '!', '@', '#', '$', '%', '^', '&', '*', '(', ')',
    '_', '-', '+', '=', '{', '}', '[', ']', ':', ';',
    '"', "'", '<', '>', ',', '.', '?', '/', '\\', '|',
    '~', '`'
  ];

  let hasOneSpecial = false;

  for(let i = 0; i < password.length; i++){

  if(specialChar.includes(password[i])){

    hasOneSpecial = true;
    break;

  }

  }

  if(hasOneSpecial){

  score ++;

  document.getElementById('special-char').className = "alert alert-success alert-dismissible fade show mt-3";

  document.getElementById('special-char-msg').innerHTML = "<p>✅ 1 special character</p>";


    
  }else{

 

      document.getElementById('special-char').className = "alert alert-danger alert-dismissible fade show mt-3";

      document.getElementById('special-char-msg').innerHTML = "<p>❌ 0 special character </p>";

      }


    //At least one number

    let hasOneNumber = false;

    const numbers = ['1','2','3','4','5','6','7','8','9','0'];

    for(let i = 0 ; i < password.length; i++){

      if(numbers.includes(password[i])){
        hasOneNumber = true;
      }

    }

    if(hasOneNumber){

      score++;

      document.getElementById('number').className = "alert alert-success alert-dismissible fade show mt-3";

      document.getElementById('msg').innerHTML = "<p>✅ 1 number</p>";

    }else{


      document.getElementById('number').className = "alert alert-danger alert-dismissible fade show mt-3";

      document.getElementById('msg').innerHTML = "<p>❌ 0 number </p>";

    }

    //Score

    

      if(score < 2) {

        document.getElementById('score').className = "alert alert-danger alert-dismissible fade show mt-3";

        document.getElementById('score-msg').innerHTML = "<p>Weak password </p>";


      }else if(score == 2){

        document.getElementById('score').className = "alert alert-warning alert-dismissible fade show mt-3";

        document.getElementById('score-msg').innerHTML = "<p>Moderate password </p>";

      }else{

        document.getElementById('score').className = "alert alert-success alert-dismissible fade show mt-3";

        document.getElementById('score-msg').innerHTML = "<p>Strong password</p>";


      }

  }


}





















