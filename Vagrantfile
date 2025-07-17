# _*_ mode: ruby _*_
# vi: set ft=ruby:

Vagrant.configure("2") do |config|
  # Cấu hình Box: Sử dụng Ubuntu 20.04 (Focal Fossa) 64-bit.
  config.vm.box = "ubuntu/focal64"

  # Cổng 8080 cho Apache (giữ lại để so sánh hoặc dùng sau)
  config.vm.network "forwarded_port", guest: 80, host: 8080

  # Cổng mới cho React Dev Server
  config.vm.network "forwarded_port", guest: 3000, host: 3000

  # Cổng mới cho Production Express Server
  config.vm.network "forwarded_port", guest:5000, host:5000

  config.vm.synced_folder "./src",  "/var/www/project"

  # Giữ lại provisioning cũ và thêm cái mới
  config.vm.provision "shell", path: "scripts/bootstrap.sh"
  config.vm.provision "shell", path: "scripts/install-node.sh" # Thêm dòng này

  # ... các dòng cấu hình khác ...
 config.vm.provision "shell", path: "scripts/bootstrap.sh"
 config.vm.provision "shell", path: "scripts/install-node.sh"
 config.vm.provision "shell", path: "scripts/install-docker.sh"
 # thêm dòng này
  # ...
end
