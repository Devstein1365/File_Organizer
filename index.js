const fs = require("fs");
const path = require("path");
const chokidar = require("chokidar");

// Define the Downloads folder path
const DOWNLOADS_FOLDER = path.join(require("os").homedir(), "Downloads");

// Define file categories and extensions
const FILE_CATEGORIES = {
    Images: [".jpg", ".jpeg", ".png", ".gif", ".svg"],
    Videos: [".mp4", ".mkv", ".avi", ".mov"],
    Documents: [".pdf", ".docx", ".txt", ".xlsx", ".pptx"],
    Music: [".mp3", ".wav", ".flac"],
    Archives: [".zip", ".rar", ".tar", ".7z"],
    Code: [".js", ".html", ".css", ".py", ".java", ".cpp"],
};

// Function to move files to the appropriate folder
const moveFile = (filePath) => {
    const ext = path.extname(filePath).toLowerCase();
    
    for (const category in FILE_CATEGORIES) {
        if (FILE_CATEGORIES[category].includes(ext)) {
            const targetFolder = path.join(DOWNLOADS_FOLDER, category);

            // Create the category folder if it doesn't exist
            if (!fs.existsSync(targetFolder)) {
                fs.mkdirSync(targetFolder);
            }

            // Move the file
            const fileName = path.basename(filePath);
            const targetPath = path.join(targetFolder, fileName);

            fs.rename(filePath, targetPath, (err) => {
                if (err) console.error(`❌ Error moving file: ${err}`);
                else console.log(`✅ Moved: ${fileName} → ${category}`);
            });

            return;
        }
    }

    console.log(`ℹ️ Unrecognized file type: ${filePath}`);
};

// Watch the Downloads folder for new files
chokidar.watch(DOWNLOADS_FOLDER, { ignored: /(^|[\/\\])\../, persistent: true })
    .on("add", (filePath) => {
        console.log(`📂 New file detected: ${filePath}`);
        moveFile(filePath);
    });

console.log("👀 Watching Downloads folder for new files...");
