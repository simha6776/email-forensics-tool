function analyzeHeaders() {
    const headers = document.getElementById('headerInput').value;
    const results = document.getElementById('results');

    // Regex to find common forensic indicators
    const from = headers.match(/^From: (.*)$/m);
    const subject = headers.match(/^Subject: (.*)$/m);
    const senderIP = headers.match(/\[(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})\]/);
    const spf = headers.match(/spf=(pass|fail|neutral)/i);

    let output = "<h3>Forensic Report:</h3>";
    output += `<p>Visible Sender: <span class="highlight">${from ? from[1] : 'Not Found'}</span></p>`;
    output += `<p>Subject Line: <span class="highlight">${subject ? subject[1] : 'Not Found'}</span></p>`;
    output += `<p>Originating IP: <span class="highlight">${senderIP ? senderIP[1] : 'Unknown'}</span></p>`;
    output += `<p>SPF Result: <span class="highlight">${spf ? spf[0] : 'No Auth Data'}</span></p>`;

    results.innerHTML = output;
}
