#!/usr/bin/env bash
# Installs Docker, Jenkins and Ansible on an Ubuntu EC2 instance. Run with: sudo bash setup-ec2.sh
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive

apt-get update
apt-get install -y ca-certificates curl wget git fontconfig openjdk-21-jre docker.io ansible

install -d -m 0755 /etc/apt/keyrings
wget -qO /etc/apt/keyrings/jenkins-keyring.asc https://pkg.jenkins.io/debian-stable/jenkins.io-2026.key
echo "deb [signed-by=/etc/apt/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/" \
  > /etc/apt/sources.list.d/jenkins.list
apt-get update
apt-get install -y jenkins

# Jenkins needs the Docker socket to build and deploy.
usermod -aG docker jenkins
usermod -aG docker ubuntu
systemctl enable --now docker jenkins
systemctl restart jenkins

docker --version
systemctl is-active docker jenkins
