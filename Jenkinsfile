pipeline {
    agent any
    stages {
        stage('Install') {
            steps { sh 'npm ci' }
        }
        stage('Test') {
            steps { sh 'npm test' }
        }
        stage('Build Image') {
            steps { sh 'docker build -t inventory-api .' }
        }
        stage('Deploy') {
            steps {
                sh 'docker rm -f inventory-api || true'
                sh 'docker run -d --name inventory-api --restart unless-stopped -p 3000:3000 inventory-api'
                sh 'sleep 5 && curl -f http://localhost:3000/health'
            }
        }
    }
}