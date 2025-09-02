function uploadFile() {
    const fileInput = document.getElementById("fileInput");
    const progressContainer = document.getElementById("progress-container");
    const progressBar = document.getElementById("progress-bar");

    if (fileInput.files.length === 0) {
        alert("Please select a file to upload.");
        return;
    }

    const file = fileInput.files[0];
    const formData = new FormData();
    formData.append("file", file);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "your-upload-endpoint-url", true);

    xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable) {
            const percentComplete = (event.loaded / event.total) * 100;
            progressBar.style.width = percentComplete + "%";
            progressBar.textContent = Math.floor(percentComplete) + "%";
        }
    });

    xhr.upload.addEventListener("loadstart", () => {
        progressContainer.style.display = "block";
    });

    xhr.upload.addEventListener("loadend", () => {
        progressBar.textContent = "Upload Complete!";
    });

    xhr.send(formData);
}
