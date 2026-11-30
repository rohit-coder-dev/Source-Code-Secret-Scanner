
function scanCode() {

    const code = document.getElementById("codeInput").value;
    const results = document.getElementById("results");

    if (code.trim() === "") {
        results.innerHTML = "<h3>Scan Results</h3><p>Please paste some code first.</p>";
        return;
    }

    const patterns = [
        {
            name: "Possible API Key",
            regex: /\b(?:api[_-]?key|secret[_-]?key)\s*[:=]\s*["'`]([^"'`\s]{6,})["'`]/gi
        },
        {
            name: "Possible Password",
            regex: /\bpassword\s*[:=]\s*["'`]([^"'`\s]{4,})["'`]/gi
        },
        {
            name: "Possible AWS Access Key",
            regex: /\bAKIA[0-9A-Z]{16}\b/g
        },
        {
            name: "Possible Secret Token",
            regex: /\b(?:access[_-]?token|auth[_-]?token)\s*[:=]\s*["'`]([^"'`\s]{6,})["'`]/gi
        }
    ];

    let findings = [];

    patterns.forEach(pattern => {

        let match;

        while ((match = pattern.regex.exec(code)) !== null) {

            const line = code.substring(0, match.index).split("\n").length;

            findings.push({
                name: pattern.name,
                line: line
            });

            if (match[0].length === 0) {
                pattern.regex.lastIndex++;
            }
        }

        pattern.regex.lastIndex = 0;
    });

    results.innerHTML = "<h3>Scan Results</h3>";

    if (findings.length === 0) {
        results.innerHTML += "<p>✅ No matching secrets found.</p>";
    } else {

        results.innerHTML += "<p>⚠️ Found " + findings.length + " possible secret(s).</p>";

        findings.forEach(item => {

            const p = document.createElement("p");

            p.textContent = "⚠️ " + item.name + " - Line " + item.line;

            results.appendChild(p);
        });
    }
}

function clearCode() {

    document.getElementById("codeInput").value = "";

    document.getElementById("results").innerHTML =
        "<h3>Scan Results</h3><p>Your scan results will appear here.</p>";
}
