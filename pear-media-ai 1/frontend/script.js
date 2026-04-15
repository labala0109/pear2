let enhancedPrompt = "";

// ENHANCE TEXT
async function enhanceText() {
  const text = document.getElementById("textInput").value;

  const res = await fetch("http://localhost:3000/enhance", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text })
  });

  const data = await res.json();
  console.log("Enhance:", data);

  enhancedPrompt = data.result;

  document.getElementById("enhancedText").innerText = enhancedPrompt;
}

// GENERATE IMAGE
async function generateImage() {
  const res = await fetch("http://localhost:3000/generate", {
    method: "POST"
  });

  const data = await res.json();
  console.log("Image:", data);

  document.getElementById("imageResult").src = data.image;
}