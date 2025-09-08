let reg_form=document.getElementById("reg_form");
let registration_form={
        "username": document.getElementById("txt_username").value,
        "email": document.getElementById("txt_email").value,
        "password": document.getElementById("txt_password").value,
        "reset": document.getElementById("txt_reset").value
   }
reg_form.addEventListener("submit", function(){
        document.writeln("Your data has been submitted!");
});


