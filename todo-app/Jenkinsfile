pipeline {
    agent none
    
    environment {
        AWS_ACCOUNT_ID = credentials('aws-account-id')
        AWS_REGION = 'us-east-2'
        IMAGE_TAG = "${BUILD_NUMBER}"
        WEB_SERVER_IP = 'YOUR_WEB_EC2_IP'
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Test') {
            steps {
                sh 'npm install'
                sh 'npm test'
            }
        }
        
        stage('Build Docker Image') {
            steps {
                script {
                    def image = docker.build("todo-app:${IMAGE_TAG}")
                    docker.withRegistry("https://${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/todo-app", 'ecr-creds') {
                        image.push("${IMAGE_TAG}")
                        image.push('latest')
                    }
                }
            }
        }
        
        stage('Deploy to EC2') {
            steps {
                sshagent(['ec2-ssh-key']) {
                    sh """
                        ssh -o StrictHostKeyChecking=no ec2-user@${WEB_SERVER_IP} '
                            docker pull ${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/todo-app:${IMAGE_TAG} &&
                            docker stop todo-app || true &&
                            docker rm todo-app || true &&
                            docker run -d --name todo-app -p 3000:3000 ${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/todo-app:${IMAGE_TAG}
                        '
                    """
                }
            }
        }
    }
    
    post {
        success {
            echo 'Pipeline completed successfully!'
            // Notify Slack/Email
        }
        failure {
            echo 'Pipeline failed!'
        }
    }
}
