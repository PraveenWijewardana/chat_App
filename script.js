    var airesult="";

function send() {

    let text = document.getElementById("messageInput").value;


    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("X-goog-api-key", "AIzaSyBclMV0CjkP-eipL0zNcPW7zaRUlwyJRQY");

    const raw = JSON.stringify({
        "contents": [
            {
                "parts": [
                    {
                        "text": text
                    }
                ]
            }
        ]
    });

    const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow"
    };

    fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent", requestOptions)
        .then((response) => response.json())
        .then((result) => {
            // document.getElementById("lblResult").innerHTML = marked.parse(result.candidates[0].content.parts[0].text);
            // console.log(result.candidates[0].content.parts[0].text);

            airesult=result.candidates[0].content.parts[0].text;
            sendMessage(airesult);
        })
}



function addMessage(text, isUser = false) {

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'ai'}`;

    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.textContent = isUser ? 'U' : 'AI';

    const content = document.createElement('div');
    content.className = 'message-content';
    content.textContent = text;

    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Send message
function sendMessage(answer) {
    const text = messageInput.value.trim();
    if (!text) return;

    addMessage(text, true);
    messageInput.value = '';

    setTimeout(() => {
        console.log(answer);
        addMessage(answer);
    }, 100);
}
