const myemail=document.getElementById("email")
const mypassword=document.getElementById("password")
const myform=document.getElementById("form")

myform.onsubmit=(e)=>{
    e.preventDefault();

    const emailvalue=myemail.value;
    const passwordvalue=mypassword.value;

    const result=localStorage.getItem("mydb")
    // console.log(result);
    
    const res=JSON.parse(result)||[]

    // if(res.emailvalue==emailvalue && res.passwordvalue==passwordvalue){
    //     alert("Login Successful....")
    //     location.href="./home.html"
    // }else{
    //     alert("Invalid Cradentials...")
    // }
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