// Load saved values when page opens
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("cash").value = localStorage.getItem("cash") || "";
    document.getElementById("stocks").value = localStorage.getItem("stocks") || "";
    document.getElementById("crypto").value = localStorage.getItem("crypto") || "";
    document.getElementById("risk_level").value = localStorage.getItem("risk_level") || "medium";
});

// Button click
document.getElementById("get-recommendation").addEventListener("click", function () {
    const resultDiv = document.getElementById("recommendation-result");

    const cash = Number(document.getElementById("cash").value);
    const stocks = Number(document.getElementById("stocks").value);
    const crypto = Number(document.getElementById("crypto").value);
    const risk = document.getElementById("risk_level").value;

    //  SAVE INPUTS (THIS WAS MISSING)
    localStorage.setItem("cash", cash);
    localStorage.setItem("stocks", stocks);
    localStorage.setItem("crypto", crypto);
    localStorage.setItem("risk_level", risk);

    fetch("http://10.170.64.123:8000/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            cash: cash,
            assets: { stocks: stocks, crypto: crypto },
            risk_level: risk
        })
    })
    .then(res => res.json())
    .then(data => {
        let html = "<table><tr><th>Asset</th><th>%</th></tr>";
        for (let key in data.allocation) {
            html += `<tr><td>${key}</td><td>${data.allocation[key]}</td></tr>`;
        }
        html += "</table>";
        html += `<p style="margin-top:10px;"><strong>Why this recommendation?</strong><br>${data.explanation}</p>`;

        resultDiv.innerHTML = html;
    })
    .catch(err => {
        resultDiv.innerHTML = "Error: " + err;
    });
});
