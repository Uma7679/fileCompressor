import React, { useState } from "react";

function FileUpload() {
    const [file, setFile] = useState(null);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleUpload = async () => {
        if (!file) return alert("Please select a file");

        const formData = new FormData();
        formData.append("file", file); // Must match @RequestParam("file") in backend

        try {
            const response = await fetch("http://localhost:8080/api/compress", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) throw new Error("Upload failed");

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;

            // Use uploaded file name + ".zip"
            a.download = file.name + ".zip";
            a.click();
            window.URL.revokeObjectURL(url);
        } catch (err) {
            console.error(err);
            alert("Error uploading file");
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>File Compressor</h2>
            <input type="file" onChange={handleFileChange} />
            <br />
            <button onClick={handleUpload} style={{ marginTop: "20px" }}>
                Compress & Download
            </button>
        </div>
    );
}

export default FileUpload;
