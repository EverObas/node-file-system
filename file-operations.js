const fs = require('fs');
 

// Create a file so we have something to read
fs.writeFileSync('sample.txt', 'Hello, my name is Krystal and I am learning Node.js!');
 
// Read the file
const fileContent = fs.readFileSync('sample.txt', 'utf8');
console.log(`Reading the file: ${fileContent}`);
 

 
// Write to a new file
fs.writeFileSync('myFile.txt', 'This is the first time I am writing to a file!');
console.log(`myFile.txt has been written successfully!`);
 
// Append more content to the same file
fs.appendFileSync('myFile.txt', '\nI just added a second line to the file.');
console.log(`A new line has been appended to myFile.txt!`);
 
// Check if sample.txt exists

if (fs.existsSync('sample.txt')) {
  console.log(`sample.txt exists!`);
} else {
  console.log(`sample.txt does not exist!`);
}
 
// Check a file that does not exist

if (fs.existsSync('randomFile.txt')) {
  console.log(`randomFile.txt exists!`);
} else {
  console.log(`randomFile.txt does not exist!`);
}
 
// Copy sample.txt to backup.txt

fs.copyFileSync('sample.txt', 'backup.txt');
console.log(`sample.txt has been copied to backup.txt`);
 
// Rename backup.txt to old_backup.txt

fs.renameSync('backup.txt', 'old_backup.txt');
console.log(`backup.txt has been renamed to old_backup.txt`);
 
// Delete old_backup.txt

fs.unlinkSync('old_backup.txt');
console.log(`old_backup.txt has been deleted`);
 
// Get information about myFile.txt

const stats = fs.statSync('myFile.txt');
 
console.log(`File size: ${stats.size} bytes`);
console.log(`Created: ${stats.birthtime}`);
console.log(`Last modified: ${stats.mtime}`);
console.log(`Is it a file? ${stats.isFile()}`);
console.log(`Is it a folder? ${stats.isDirectory()}`);