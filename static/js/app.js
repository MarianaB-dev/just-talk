
document.addEventListener("DOMContentLoaded", () => {
    // Get elements from the voice page
    const startButton = document.querySelector(".voice-start-button");
    const endButton = document.querySelector(".voice-end-button");
    const statusMessage = document.querySelector(".voice-status");
    const instructionMessage = document.querySelector(".voice-instruction");
    const languageSelect = document.querySelector("#language");

    if (!startButton || !endButton || !statusMessage || !instructionMessage) {
        console.error("Voice page elements were not found.");
        return;
    }

    // Check browser voice support
    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    const speechSupported = "speechSynthesis" in window;

    let recognition = null;
    let conversationActive = false;
    let isProcessing = false;
    let isSpeaking = false;

    // Get the selected language
    function getLanguage() {
        const selectedOption = languageSelect
            ? languageSelect.options[languageSelect.selectedIndex]
            : null;

        const value = selectedOption
            ? selectedOption.value.toLowerCase()
            : "english";

        const label = selectedOption
            ? selectedOption.textContent.toLowerCase()
            : "english";

        const languages = {
            english: "en-US",
            swedish: "sv-SE",
            svenska: "sv-SE",
            ukrainian: "uk-UA",
            українська: "uk-UA",
            german: "de-DE",
            french: "fr-FR",
            spanish: "es-ES"
        };

        return languages[value] || languages[label] || "en-US";
    }

    // Update the conversation status
    function updateStatus(status) {
        statusMessage.textContent = status;
    }

    // Start listening to the user
    function startListening() {
        if (!conversationActive || isProcessing || isSpeaking) {
            return;
        }

        recognition = new SpeechRecognition();

        recognition.lang = getLanguage();
        recognition.continuous = true;
        recognition.interimResults = true;

        recognition.onstart = () => {
            updateStatus("Listening...");
        };

        recognition.onresult = (event) => {
            let spokenText = "";

            for (let i = event.resultIndex; i < event.results.length; i++) {
                if (event.results[i].isFinal) {
                    spokenText += event.results[i][0].transcript + " ";
                }
            }

            spokenText = spokenText.trim();

            if (spokenText && !isProcessing) {
                isProcessing = true;
                recognition.stop();
                sendMessageToAI(spokenText);
            }
        };

        recognition.onerror = (event) => {
            console.error("Speech recognition error:", event.error);

            if (
                event.error === "not-allowed" ||
                event.error === "service-not-allowed"
            ) {
                conversationActive = false;
                updateStatus("Microphone access denied");
                startButton.disabled = false;
                endButton.disabled = true;
                instructionMessage.textContent =
                    "Please allow microphone access in your browser.";
            }
        };

        recognition.onend = () => {
            if (conversationActive && !isProcessing && !isSpeaking) {
                startListening();
            }
        };

        try {
            recognition.start();
        } catch (error) {
            console.error("Could not start microphone:", error);
            updateStatus("Microphone could not start");
        }
    }

    // Send the user's speech to the AI backend
    async function sendMessageToAI(message) {
        if (!conversationActive) {
            return;
        }

        updateStatus("Thinking...");

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: message
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "AI response failed.");
            }

            if (!data.reply) {
                throw new Error("The AI returned an empty response.");
            }

            if (conversationActive) {
                speakResponse(data.reply);
            }

        } catch (error) {
            console.error("AI communication error:", error);

            if (conversationActive) {
                updateStatus("Connection problem");
                isProcessing = false;
                instructionMessage.textContent =
                    "Please try speaking again.";
                startListening();
            }
        }
    }

    // Speak the AI response aloud
    function speakResponse(text) {
        if (!conversationActive) {
            return;
        }

        isProcessing = false;
        isSpeaking = true;

        updateStatus("Speaking...");

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = getLanguage();
        utterance.rate = 1;
        utterance.pitch = 1;

        utterance.onend = () => {
            isSpeaking = false;

            if (conversationActive) {
                startListening();
            }
        };

        utterance.onerror = (event) => {
            console.error("Speech output error:", event.error);
            isSpeaking = false;

            if (conversationActive) {
                updateStatus("Ready to listen");
                startListening();
            }
        };

        window.speechSynthesis.speak(utterance);
    }

    // Start the conversation
    function startConversation() {
        if (!SpeechRecognition || !speechSupported) {
            updateStatus("Voice features are not supported");
            instructionMessage.textContent =
                "Please use a supported browser.";
            return;
        }

        conversationActive = true;
        isProcessing = false;
        isSpeaking = false;

        startButton.disabled = true;
        endButton.disabled = false;

        instructionMessage.textContent =
            "Speak naturally. Just talk!";

        startListening();
    }

    // End the conversation
    function endConversation() {
        conversationActive = false;
        isProcessing = false;
        isSpeaking = false;

        if (recognition) {
            recognition.onend = null;
            recognition.stop();
            recognition = null;
        }

        window.speechSynthesis.cancel();

        startButton.disabled = false;
        endButton.disabled = true;

        updateStatus("Conversation ended");

        instructionMessage.textContent =
            "Press the microphone button to begin your conversation.";
    }

    // Connect buttons
    startButton.addEventListener("click", startConversation);
    endButton.addEventListener("click", endConversation);

    console.log("Just talk! voice conversation is ready.");
});
