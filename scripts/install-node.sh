#!/bin/bash

echo "Installing Node.js 20 and build tools..."
# Thêm kho lưu trữ của NodeSource để có phiên bản Node.js mới
curl -fsSL http://deb.nodesource.com/setup_20.x | sudo -E bash -
# Cài đặt Node.js và build-essential (Cần cho một số package)
sudo apt-get install -y nodejs build-essential
echo "Node.js installation complete."


# Kiểm tra phiên bản
node -v
npm -v
