const socket = new WebSocket("ws://localhost:8000/server");

socket.onopen = () => {
  console.log("WebSocket connection established!");
};

socket.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.type === "next_number") {
    document.getElementById("nextNumber").innerText = data.number;
  }
};

function callPatient() {
  socket.send(JSON.stringify({ type: "call_patient" }));
}
