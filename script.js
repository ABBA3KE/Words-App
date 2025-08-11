async function fetchWordData() {
  const word = document.getElementById("wordinput").value.trim();
  const detailType = document.getElementById("detailType").value.trim(); 
  const resultBox = document.getElementById("resultBox");

  if (!word) {
    resultBox.innerHTML = "<p>Please enter a word.</p>";
    return;
  }

  const url = `https://wordsapiv1.p.rapidapi.com/words/${word}/${detailType}`; 
  console.log("Request URL:", url);

  try {
    const response = await fetch (url , {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": "<your-api-key-here>", // actual API key here
        "X-RapidAPI-Host": "wordsapiv1.p.rapidapi.com",
        "Accept": "application/json" 
      }
    });

    const data = await response.json();
    console.log("API Response:", data);
    resultBox.innerHTML = "<pre>" + JSON.stringify(data, null, 2) + "</pre>";
  } catch (error) {
    resultBox.innerHTML = "<p>Error fetching data. Check API key or Internet connection.</p>"; 
  }
}
