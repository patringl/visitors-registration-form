const canvas = document.getElementById("signature");
const ctx = canvas.getContext("2d");

let drawing = false;

// Fix canvas resolution
function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
}
resizeCanvas();

// Mouse events
canvas.addEventListener("mousedown", () => drawing = true);
canvas.addEventListener("mouseup", () => {
  drawing = false;
  ctx.beginPath();
});
canvas.addEventListener("mousemove", draw);

// Touch events
canvas.addEventListener("touchstart", () => drawing = true);
canvas.addEventListener("touchend", () => {
  drawing = false;
  ctx.beginPath();
});
canvas.addEventListener("touchmove", drawTouch);
function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function draw(e) {
  if (!drawing) return;

  ctx.lineWidth = 2;
  ctx.lineCap = "round";

  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
}

function drawTouch(e) {
  e.preventDefault();
  if (!drawing) return;

  const rect = canvas.getBoundingClientRect();
  const touch = e.touches[0];

  const x = touch.clientX - rect.left;
  const y = touch.clientY - rect.top;

  ctx.lineWidth = 2;
  ctx.lineCap = "round";

  ctx.lineTo(x, y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y);
}

function resetForm() {
  document.querySelectorAll("input").forEach(input => input.value = "");
  clearSignature();

}
function clearSignature() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

const scriptURL = "https://script.google.com/macros/s/AKfycbzDwheFLpDocJBmTTMS91eHB-2N4J2U2AnKYmFatJDopxez8seLl4aGgF617kJKtQqAfw/exec";

// 🔥 MAIN SUBMIT FUNCTION
function submitForm() {
  const timeIn = document.getElementById("timeIn").value;
  const timeOut = document.getElementById("timeOut").value;

  let status = "";

  if (timeIn && !timeOut) {
    status = "IN";
  } else if (timeOut) {
    status = "OUT";
  } else {
    alert("Please enter Time In or Time Out");
    return;
  }

  const data = {
    date: document.getElementById("date").value,
    timeIn: timeIn,
    timeOut: timeOut,
    name: document.getElementById("name").value,
    unit: document.getElementById("unit").value,
    company: document.getElementById("company").value,
    purpose: document.getElementById("purpose").value,
    signature: canvas.toDataURL(),
    status: status
  };

  fetch(scriptURL, {
    method: "POST",
    body: JSON.stringify(data)
  })
  .then(() => {
    alert("Record Saved Successfully!");
    clearForm();
  })
  .catch(() => alert("Error saving data"));
}

function clearForm() {
  document.querySelectorAll("input").forEach(input => input.value = "");
  clearSignature();
}