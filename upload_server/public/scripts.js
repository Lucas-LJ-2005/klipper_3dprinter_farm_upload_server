let currentPrinterIP = document.getElementById('printerSelect').value;

// Function to update the IP address based on the selected printer
function updateUploadURL() {
    currentPrinterIP = document.getElementById('printerSelect').value;
}

// Function to handle file upload
function uploadFile() {
    const fileInput = document.getElementById('fileUpload');
    const print = document.getElementById('printOption').value;

    const formData = new FormData();
    formData.append('file', fileInput.files[0]);
    formData.append('print', print);

    const uploadURL = `http://${currentPrinterIP}/server/files/upload`;

    console.log('Uploading to:', uploadURL);
    console.log('FormData contents:', {
        file: fileInput.files[0],
        print: print,
    });

    fetch(uploadURL, {
        method: 'POST',
        body: formData,
        mode: 'no-cors', // Use no-cors mode to bypass CORS policy
    })
    .then(response => {
        // With no-cors mode, the response is opaque, and you cannot access its body or status
        console.log('Request completed. Note: response is opaque and cannot be inspected.');
        alert("Check printer if file is uploaded correctly!");
    })
    .catch(error => {
        console.error('Error occurred during file upload:', error);
        alert("Check printer if file is uploaded correctly!");
    });
}
