const socket = new WebSocket("ws://localhost:8000/server");
socket.onopen = () => {
  console.log("WebSocket connection established!");
};
socket.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.type === "current_number" || data.type === "new_number") {
    document.getElementById("currentNumber").innerText = data.number;
  }
};

function takeNumber() {
  socket.send(JSON.stringify({ type: "take_number" }));

  const current = document.getElementById("currentNumber").innerText;
  document.getElementById(
    "yourNumber"
  ).innerText = `Your number: \n ${current}`;
}
