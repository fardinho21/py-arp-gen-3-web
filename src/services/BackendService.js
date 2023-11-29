

// PLACEHOLDER
const submitUserInput = (userInput) =>
{
    let requestObject = 
    {
        method: "POST", 
        header: {"Content-Type": "application/json", body: JSON.stringify({arpeggioConfiguration: userInput})}
    }

    return fetch("http://localhost:8080/submit-user-input", requestObject)
}


export const BackendService =
{
    submitUserInput
}