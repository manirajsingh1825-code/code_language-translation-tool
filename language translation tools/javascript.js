async function translateText() {
    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    if (text === "") {
        alert("Please enter text");
        return;
    }

    const response = await fetch("https://libretranslate.de/translate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            q: text,
            source: source,
            target: target,
            format: "text"
        })
    });

    const data = await response.json();
    document.getElementById("outputText").value = data.translatedText;
}
