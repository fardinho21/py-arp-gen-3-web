const port = parseInt(process.env.PORT) || 8080;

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

    return fetch(`http://localhost:${port}/arpgen3/submit-user-input`, requestObject)
}


export const BackendService =
{
    submitUserInput
}