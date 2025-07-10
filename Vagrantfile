# -*- mode: ruby -*-
# vi: set ft=ruby :

# _*_ mode: ruby _*_
# vi: set ft=ruby:

Vagrant.configure("2") do |config|
  # 1. Cấu hình Box: Sử dụng Ubuntu 20.04 (Focal Fossa) 64-bit.
  config.vm.box = "ubuntu/focal64"

  # 2. Cấu hình mạng:
  # Chuyển tiếp (forward) cổng 8000 từ máy thật sang cổng 80 của máy ảo (cổng HTTP mặc định).
  # Giúp ta truy cập web server trên máy ảo từ trình duyệt máy thật qua địa chỉ http://localhost.8080
  # Cổng 8080 cho Apache (giữ lại để so sánh hoặc dùng sau)
  config.vm.network "forwarded_port", guest: 80, host: 8080

  # 3. Cấu hình Thư mục Đồng bộ(Synced Folder):
  # Đồng bộ thư mục 'src' trên máy thật với thư mục '/var/www/project' trên máy ảo.
  # Bất kì thay đổi nào trong thư mục 'src' sẽ ngay lập tức được phản ánh trong máy ảo.
  config.vm.synced_folder  "./src", "/var/www/project"

  # 4. Cấu hình Provisioning:
  # Chạy kịch bản bootstrap.sh để tự động cài đặt Apache.
  config.vm.provision "shell", path: "scripts/bootstrap.sh"

  #5. Cổng mới cho React Dev Server
  config.vm.network "forwarded_port", guest: 3000, host: 3000

  #6. Cổng mới cho Production Express Server
  config.vm.network "forwarded_port", guest:5000, host:5000

  config.vm.synced_folder "./src", "/var/www/project"

  #7. Giữ lại provisioning cũ và thêm cái mới
  config.vm.provision "shell", path: "scripts/bootstrap.sh"
  config.vm.provision "shell", path: "scripts/install-node.sh" # Thêm dòng này
end
