let mediaRecorder;
let recordedChunks = [];

document.getElementById("startBtn").addEventListener("click", async () => {
  const stream = await navigator.mediaDevices.getDisplayMedia({
    video: { mediaSource: "screen" }
  });

  mediaRecorder = new MediaRecorder(stream);
  mediaRecorder.ondataavailable = (event) => {
    if (event.data.size > 0) {
      recordedChunks.push(event.data);
    }
  };

  mediaRecorder.onstop = () => {
    const blob = new Blob(recordedChunks, { type: "video/webm" });
    const url = URL.createObjectURL(blob);
    const video = document.getElementById("preview");
    video.src = url;

    // indirilebilir link
    const a = document.createElement("a");
    a.href = url;
    a.download = "recording.webm";
    a.click();
    recordedChunks = [];
  };

  mediaRecorder.start();
  document.getElementById("startBtn").disabled = true;
  document.getElementById("stopBtn").disabled = false;
});

document.getElementById("stopBtn").addEventListener("click", () => {
  mediaRecorder.stop();
  document.getElementById("startBtn").disabled = false;
  document.getElementById("stopBtn").disabled = true;
});
