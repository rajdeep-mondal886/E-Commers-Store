const myemail=document.getElementById("email")
const mypassword=document.getElementById("password")
const myform=document.getElementById("form")

myform.onsubmit=(e)=>{
    e.preventDefault();

    const emailvalue=myemail.value;
    const passwordvalue=mypassword.value;

    const result=localStorage.getItem("mydb")
    
    const res=JSON.parse(result)||[]

    const user=res.find((data)=>{
        return data.emailvalue===emailvalue && data.passwordvalue===passwordvalue
    })

    if (user){
        alert("Login Successful...")
        localStorage.setItem("currentUser", JSON.stringify(user));

        location.href = "./index.html";
    }else{
        alert("Invalid Credentials...")
    }

}
