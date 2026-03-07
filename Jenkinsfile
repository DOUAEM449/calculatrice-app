pipeline {
    agent any
    tools {
        nodejs 'NodeJS'
    }
    stages {
        stage('Installation des dépendances') {
            steps {
                bat 'npm install'
            }
        }
        stage('Tests') {
            steps {
                bat 'npm test'
            }
        }
        stage('Build') {
            steps {
                echo 'Build en cours...'
            }
        }
    }
    post {
        success {
            echo 'Bravo, déploiement réussi !'
        }
    }
}