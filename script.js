// Get HTML elements
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const translateButton = document.getElementById("translateButton");
const copyButton = document.getElementById("copyButton");
const clearButton = document.getElementById("clearButton");
const swapButton = document.getElementById("swapButton");

const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");


// Clear Button
clearButton.addEventListener("click", function () {

    inputText.value = "";
    outputText.value = "";

});


// Copy Button
copyButton.addEventListener("click", async function () {

    if (!outputText.value.trim()) {
        alert("There is no translation to copy!");
        return;
    }

    try {
        await navigator.clipboard.writeText(outputText.value);
        alert("Translation copied!");
    } catch (error) {
        alert("Unable to copy translation.");
    }

});


// Swap Languages
swapButton.addEventListener("click", function () {

    const oldSource = sourceLanguage.value;

    sourceLanguage.value = targetLanguage.value;
    targetLanguage.value = oldSource;

    const oldInput = inputText.value;

    inputText.value = outputText.value;
    outputText.value = oldInput;

});


// Translation Function
translateButton.addEventListener("click", async function () {

    const text = inputText.value.trim();

    const textToTranslate =
    text === text.toUpperCase()
        ? text.toLowerCase()
        : text;

    if (!text) {
        alert("Please enter some text!");
        return;
    }

    if (sourceLanguage.value === targetLanguage.value) {
        alert("Select two different languages!");
        return;
    }

    try {

        translateButton.disabled = true;
        translateButton.textContent = "Translating...";

        outputText.value = "";

        const params = new URLSearchParams({
            client: "dict-chrome-ex",
            sl: sourceLanguage.value,
            tl: targetLanguage.value,
            dt: "t",
            q: textToTranslate
        });

        const apiURL =
            `https://translate.googleapis.com/translate_a/single?${params}`;

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Google translation service unavailable.");
        }

        const data = await response.json();

        if (!Array.isArray(data[0])) {
            throw new Error("Invalid translation response.");
        }

        const translatedText = data[0]
            .map(item => item[0])
            .filter(Boolean)
            .join("");

        if (!translatedText) {
            throw new Error("No translation received.");
        }

        outputText.value = translatedText;

    }

    catch (error) {

        console.error("Translation Error:", error);

        alert(error.message);

    }

    finally {

        translateButton.disabled = false;
        translateButton.textContent = "Translate";

    }

});