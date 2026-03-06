#!/bin/bash
yum update -y
yum install -y docker docker-compose
systemctl start docker
systemctl enable docker
usermod -a -G docker ubuntu

# Create docker-compose.yml
cat > /home/ec2-user/docker-compose.yml << EOF
version: '3.8'
services:
  todo-app:
    image: \${AWS_ACCOUNT_ID}.dkr.ecr.us-east-1.amazonaws.com/todo-app:latest
    ports:
      - "3000:3000"
    restart: always
EOF
