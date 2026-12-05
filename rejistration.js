const myemail=document.getElementById("email")
const mypassword=document.getElementById("password")
const myform=document.getElementById("form")


myform.onsubmit=(e)=>{
    e.preventDefault();

    const emailvalue=myemail.value;
    const passwordvalue=mypassword.value;

    console.log(emailvalue);
    console.log(passwordvalue);
    
    const data={
        emailvalue,
        passwordvalue
    }
    
    let users=JSON.parse(localStorage.getItem("mydb"))||[];

    

    users.push(data);

    console.log(data);

    
    // const result=JSON.stringify(data)
    // console.log(result);

    // localStorage.setItem("mydb",result)
    localStorage.setItem("mydb",JSON.stringify(users))
    alert("Registration successful....")
    location.href="./login.html"
}