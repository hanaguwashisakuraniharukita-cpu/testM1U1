let userRole = "admin";
let accessLevel;

if(userRole === "admin"){
    accessLevel ="Full access gtanted";
}else if (userRole === "manager"){
    accessLevel = "Limited access gtranted";
}else{
    accessLevel = "No access granted";
}

console.log("Access Level:", accessLevel);

let isLoggedIn = true;
let userMessage;

if(isLoggedIn){
    if(userRole === "admin"){
        userMessage = "Welcome, Admin!";
    }else{
        userMessage = "Welcome, User!"
    }
}else{
    userMessage = "Please log in to access the system.";
}

console.log("User Message;", userMessage);

let userType = "subscriber";
let userCategory;

switch(userType){
    case "admin":
        userCategory ="管理者";
        break;
    
    case "manager":
        userCategory ="幹部社員";
        break;
    case "subscriber":
        userCategory ="サブスク会員";
        break;
    default:
        userCategory = "君誰よ？";

}

console.log("User Cateory:", userCategory);

let isAuthenticated = true;
let authenticationStatus = isAuthenticated ? "Authenticated" : "Not authenticated";

console.log("Authentication Status:", authenticationStatus);

