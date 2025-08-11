document.getElementById("checkBtn").addEventListener("click", async () => {
  const ip = document.getElementById("ipInput").value.trim();
  const resultDiv = document.getElementById("result");

  if (!isValidIP(ip)) {
    resultDiv.textContent = "❌ Invalid IP address";
    resultDiv.style.color = "red";
    return;
  }

  const ipClass = getIPClass(ip);
  resultDiv.textContent = `✅ The IP belongs to CLASS ${ipClass}`;
  resultDiv.style.color = "lightgreen";

  // Save to backend
  await fetch("http://localhost:5000/save-ip", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ip, ipClass })
  });
});

// Validate IPv4
function isValidIP(ip) {
  const pattern = /^(\d{1,3}\.){3}\d{1,3}$/;
  return pattern.test(ip) && ip.split(".").every(num => num >= 0 && num <= 255);
}

// Determine IP class
function getIPClass(ip) {
  const firstOctet = parseInt(ip.split(".")[0], 10);
  if (firstOctet >= 1 && firstOctet <= 126) return "A";
  if (firstOctet >= 128 && firstOctet <= 191) return "B";
  if (firstOctet >= 192 && firstOctet <= 223) return "C";
  if (firstOctet >= 224 && firstOctet <= 239) return "D";
  if (firstOctet >= 240 && firstOctet <= 255) return "E";
  return "Unknown";
}

document.getElementById("docBtn").addEventListener("click", () => {
  window.location.href = "documentation.html";
});

console.log("I am building a small application for network engineer");
