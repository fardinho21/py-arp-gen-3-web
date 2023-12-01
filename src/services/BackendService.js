

// PLACEHOLDER
const submitUserInput = (userInput) =>
{   
    console.log(userInput)
    let requestObject = 
    {
        method: "POST", 
        headers: {"Content-Type": "application/json"}, 
        body: JSON.stringify(userInput)        
    }

    return fetch("http://localhost:8080/arpgen3/submit-user-input", requestObject)
}


export const BackendService =
{
    submitUserInput
}