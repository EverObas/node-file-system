const fs = require('fs');
const path = require('path');
 
// to create a single directory
fs.mkdirSync('myFolder');
console.log(`myFolder has been created!`);
 
// to create nested directories
fs.mkdirSync('parentFolder/childFolder', { recursive: true });
console.log(`parentFolder/childFolder has been created!`);
 
// Read what is inside a directory
const contents = fs.readdirSync('parentFolder');
console.log(`\nContents of parentFolder: ${contents}`);
 
 
// to delete a directory and everything inside it
fs.rmSync('parentFolder', { recursive: true });
console.log(`\nparentFolder and everything inside it has been deleted!`);

 
// to create some files to search through
fs.mkdirSync('searchFolder');
fs.writeFileSync('searchFolder/notes.txt', 'some notes');
fs.writeFileSync('searchFolder/index.js', 'some code');
fs.writeFileSync('searchFolder/data.txt', 'some data');
fs.writeFileSync('searchFolder/app.js', 'more code');
 
// to find all files with a specific extension
function findFilesByExtension(folder, extension) {
  const files = fs.readdirSync(folder);
  const matchedFiles = [];
 
  for (const file of files) {
    if (path.extname(file) === extension) {
      matchedFiles.push(file);
    }
  }
 
  return matchedFiles;
}
 
const txtFiles = findFilesByExtension('searchFolder', '.txt');
console.log(`\n.txt files found: ${txtFiles}`);
 
const jsFiles = findFilesByExtension('searchFolder', '.js');
console.log(`.js files found: ${jsFiles}`);
 
// to create a folder structure to display as a tree
fs.mkdirSync('treeFolder/src', { recursive: true });
fs.mkdirSync('treeFolder/data', { recursive: true });
fs.writeFileSync('treeFolder/index.js', '');
fs.writeFileSync('treeFolder/src/app.js', '');
fs.writeFileSync('treeFolder/data/file.txt', '');
 
// to generate and print the tree
function generateTree(folder, indent) {
  const items = fs.readdirSync(folder);
 
  for (const item of items) {
    const itemPath = path.join(folder, item);
    const stats = fs.statSync(itemPath);
 
    console.log(`${indent}${item}`);
 
    if (stats.isDirectory()) {
      generateTree(itemPath, indent + '  ');
    }
  }
}
 
console.log(`\ntreeFolder/`);
generateTree('treeFolder', '  ');