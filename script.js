
const chatWindow = document.getElementById("chatWindow");

function appendMessage(text, sender) {
    const div = document.createElement("div");
    div.className = "message " + sender;
    div.innerText = text;
    chatWindow.appendChild(div);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById("messageInput");
    const text = input.value.trim();
    if (!text) return;

    appendMessage(text, "user");
    input.value = "";

    setTimeout(() => {
        const aiReply = "AI: " + generateAI(text);
        appendMessage(aiReply, "ai");
    }, 600);
}

function generateAI(userText) {
    return "I received: " + userText;
}

let recorder, audioChunks = [];

async function startRecording() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        recorder = new MediaRecorder(stream);

        recorder.ondataavailable = e => audioChunks.push(e.data);

        recorder.onstop = () => {
            const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
            const url = URL.createObjectURL(audioBlob);
            appendMessage("Voice message recorded. (Playback not implemented)", "user");
            audioChunks = [];
        };

        recorder.start();
        setTimeout(() => recorder.stop(), 3000);

        appendMessage("Recording voice message...", "user");
    } catch (e) {
        appendMessage("Microphone not allowed.", "ai");
    }
}
