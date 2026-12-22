@echo off
echo Starting Streamlabs Chatbox Live Preview...
start http://localhost:3456
node "%~dp0preview\server.js"
