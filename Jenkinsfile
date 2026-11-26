pipeline {
    agent any

    stages {
        stage('Clone') {
            steps {
                checkout scm
                bat 'dir'
            }
        }
        stage('Install') {
            steps {
                bat 'node --version'
                bat 'npm --version'
                bat 'npm install'
            }
        }
        stage('Test') {
            steps {
                echo 'Running tests...'
                bat 'npm test'
            }
        }
        stage('Build') {
            steps {
                echo 'Building the project...'
                bat 'dir'
            }
        }
        stage('Deploy') {
            steps {
                echo 'Deploying...'
            }
        }
    }

    post {
        success { echo 'Pipeline completed successfully.' }
        failure { echo 'Pipeline failed. Check the console output.' }
    }
}
