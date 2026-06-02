function validateData(){
    // Validate Username
    const username = document.getElementById("username")
    const email = document.getElementById("email")
    const password = document.getElementById("password")
    const confirmPassword = document.getElementById("confirm-password")
    const male = document.getElementById("male")
    const female = document.getElementById("female")
    const agree = document.getElementById("agree")

    if(username.value.length == 0)
        alert('Username is required')
    
    else if(username.value.length <= 5)
        alert('Username must be more than 5 character')
    
    else if(email.value.length == 0)
        alert('Email is required')
    
    else if(!email.value.endsWith("@gmail.com")){
        alert("Email must be end with @gmail.com")  
    } 
    
    else if(password.value.length == 0){
        alert('Password is required')   
    } 
    
    else if(!isAlphanumeric(password.value)) {
        alert("Password must be alphanumeric")
    } 
    
    else if(password.value.includes(" ")){
        alert("Password cannot contain space")
    } 
    
    else if(confirmPassword.value != password.value){
        alert('Confirm password must be same as password')
    } 
    
    else if(!male.checked && !female.checked) {
        alert("Gender is reqired")
    }

    else if(!agree.checked) {
        alert('You must be agree with terms and conditions')
    }

    else {
        alert('Register Success')
        document.getElementById("output").innerHTML = `
            <h2> Register Data </h2>
            <p><strong>Username: </strong>${username.value}</p>
            <p><strong>Email: </strong> ${email.value}</p>
            <p><strong>Gender: </strong>${male.checked ? "Male" : "Female"}</p>
        `

        document.getElementById('register-form').reset()
    }

}

function isAlphanumeric(text) {
    var isAlpha = false
    var isNum = false

    for(let i=0; i<text.length; i++) {
        if(!isNaN(text[i])) {
            isNum = true
        } else{
            isAlpha = true
        }

        if(isNum && isAlpha){
            return true
        }
    }

    return false
}