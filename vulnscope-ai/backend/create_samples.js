const AdmZip = require('adm-zip');
const fs = require('fs');
const path = require('path');

// Adjust path to point to samples dir from backend/
const samplesDir = path.join(__dirname, '../../samples');

if (!fs.existsSync(samplesDir)) {
    fs.mkdirSync(samplesDir, { recursive: true });
}

// Java Sample
const javaZip = new AdmZip();
javaZip.addFile("VulnerableApp.java", Buffer.from(`
public class VulnerableApp {
    public void login(String user, String pass) {
        String query = "SELECT * FROM users WHERE user = '" + user + "' AND pass = '" + pass + "'";
        Statement.execute(query);
    }
    
    public void connect() {
        String password = "superSecretPassword123";
        System.out.println("Connecting...");
    }
}
`));
javaZip.writeZip(path.join(samplesDir, "sample-java-vuln.zip"));

// Python Sample
const pythonZip = new AdmZip();
pythonZip.addFile("vulnerable_script.py", Buffer.from(`
import os
import subprocess

def run_command(cmd):
    os.system(cmd)
    subprocess.call(cmd, shell=True)

def calc(expr):
    return eval(expr)
`));
pythonZip.writeZip(path.join(samplesDir, "sample-python-vuln.zip"));

console.log("Samples created successfully at " + samplesDir);
