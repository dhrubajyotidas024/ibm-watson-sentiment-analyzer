async function analyzeURL(){

    const url = document.getElementById("urlInput").value;

    const loadingDiv = document.getElementById("loading");

    const resultDiv = document.getElementById("result");

    if(!url){

        alert("Please enter a URL");

        return;
    }

    loadingDiv.innerHTML = "Analyzing Website...";

    resultDiv.innerHTML = "";

    try{

        const response = await fetch("/analyze", {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                url:url
            })
        });

        const data = await response.json();

        console.log(data);

        loadingDiv.innerHTML = "";

        const sentiment = data.sentiment.document;

        const emotion = data.emotion.document.emotion;

        let sentimentClass = "neutral";

        if(sentiment.label === "positive"){
            sentimentClass = "positive";
        }

        if(sentiment.label === "negative"){
            sentimentClass = "negative";
        }

        let keywordsHTML = "";

        data.keywords.forEach(keyword => {

            keywordsHTML += `
                <div class="item">
                    ${keyword.text}
                </div>
            `;
        });

        let entitiesHTML = "";

        data.entities.forEach(entity => {

            entitiesHTML += `
                <div class="item">
                    ${entity.text} (${entity.type})
                </div>
            `;
        });

        resultDiv.innerHTML = `

        <div class="card">

            <h2>Sentiment Analysis</h2>

            <p>
                <strong>Label:</strong>

                <span class="${sentimentClass}">
                    ${sentiment.label.toUpperCase()}
                </span>
            </p>

            <br>

            <p>
                <strong>Score:</strong>
                ${sentiment.score}
            </p>

        </div>

        <div class="card">

            <h2>Emotion Analysis</h2>

            <p>Joy: ${emotion.joy}</p>
            <p>Sadness: ${emotion.sadness}</p>
            <p>Fear: ${emotion.fear}</p>
            <p>Anger: ${emotion.anger}</p>
            <p>Disgust: ${emotion.disgust}</p>

        </div>

        <div class="card">

            <h2>Keywords</h2>

            ${keywordsHTML}

        </div>

        <div class="card">

            <h2>Entities</h2>

            ${entitiesHTML}

        </div>

        `;

    }catch(error){

        console.log(error);

        loadingDiv.innerHTML = "";

        resultDiv.innerHTML = `

        <div class="card">

            <h2>Error</h2>

            <p>
                Failed to analyze website.
            </p>

        </div>

        `;
    }
}