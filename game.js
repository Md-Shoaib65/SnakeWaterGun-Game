
let user = prompt("Enter S, W or G")
let macI = Math.floor(Math.random() * 3);
let mac = ["S", "W", "G"][macI]

const match = (mac, user)=>{
    if(mac === user){
        return "Nobody. Match is tied"
    }
    else if(mac === "S" && user === "W"){
        return "mac"
    }
       else if(mac === "S" && user === "G"){
        return "user"
    }
       else if(mac === "G" && user === "W"){
        return "user"
    }
       else if(mac === "G" && user === "S"){
        return "mac"
    }
       else if(mac === "W" && user === "S"){
        return "user"
    }
         else if(mac === "W" && user === "G"){
        return "mac"
    }  
}
let result = match(mac, user)
document.write(`MAC:${mac} and User:${user} \nThe winner is: ${result}`)   // Template literal 