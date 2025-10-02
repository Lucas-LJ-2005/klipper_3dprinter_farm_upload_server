# Klipper 3D Printer Farm – Upload Server

This is a simple **upload server** that lets you easily send `.gcode` files to Klipper-based 3D printers via a web interface.

It is designed to run on a lightweight Linux install such as **Ubuntu Server** or **Raspberry Pi OS Lite**.

---

## What You’ll Need

- A Linux-based machine (Ubuntu or Raspberry Pi OS Lite)
- SSH access from a Windows PC or other device
- Node.js installed
- The `UPLOAD_SERVER` folder

---

## Step 1 – Transfer the Server Folder

Transfer the `UPLOAD_SERVER` folder to your Linux machine.  
Preferably place it inside the home directory of your user:

```bash
/home/user/UPLOAD_SERVER
```

Replace `user` with your actual Linux username if needed.

---

## Step 2 – Update Your System

Update and upgrade the system packages:

```bash
sudo apt update
sudo apt upgrade
```

Then reboot the machine:

```bash
sudo reboot
```

---

## Step 3 – Install Node.js

Install Node.js, which is required to run the server:

```bash
sudo apt install nodejs
```

---

## Step 4 – Start the Upload Server

Navigate to the folder containing `server.js`:

```bash
cd /home/user/UPLOAD_SERVER
```

Run the server:

```bash
node server.js
```

This will start a local web server on port `3000`.  
You can now access it in a browser:

```
http://<your-device-ip>:3000
```

Example:

```
http://192.168.1.1:3000
```

---

## Step 5 – Enable Server to Start on Boot

To make the server run automatically after each reboot:

1. Open the `rc.local` file:

```bash
sudo nano /etc/rc.local
```

2. Add the following lines **just above** `exit 0`:

```bash
cd /home/user/UPLOAD_SERVER
node server.js &
```

> The `&` at the end ensures the script runs in the background.

3. Save and exit the file (`Ctrl + O`, then `Enter`, then `Ctrl + X`).

---

## All Done!

Your upload server should now be:

- **Running at boot**
- **Accessible over your local network**
- **Ready to receive G-code files**

You can upload files from any browser via:

```
http://<your-device-ip>:3000
```

---

## Additional – Add IP adresses to the HTML File

1. Open `index.html` (or the main HTML file) in a text editor like Visual Studio Code(windows) or `sudo nano` on linux
2. Find the following section inside file:

```html
<select id="printerSelect" onchange="updateUploadURL()">
    <option value="10.50.50.1">Printer-1</option>
    <option value="10.50.50.2">Printer-2</option>
    <option value="10.50.50.3">Printer-3</option>
    <option value="10.50.50.4">Printer-4</option>
    <option value="10.50.50.5">Printer-5</option>
    <option value="10.50.50.6">Printer-6</option>
    <option value="10.50.50.7">Printer-7</option>
</select>
```

Either replace the IP adresses that you need or add more IP adresses by copy and pasting a new line under an excisting one (dont forget to save the file after the changes have been made).

reboot the server or pi to let the changes take place

```bash
node server.js
```

or

```bash
sudo reboot
```

## Additional – Static IP

To get your install a static IP adress, use:

```bash
nmtui
```

which get's you an easy UI to change network configurations

for more information: https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/7/html/networking_guide/sec-configuring_ip_networking_with_nmtui