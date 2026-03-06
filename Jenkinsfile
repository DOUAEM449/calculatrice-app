pipeline {
    agent any
    tools {
        nodejs 'NodeJS' // هادي هي ديك السمية لي عطيناها فـ Jenkins قبيلة
    }
    stages {
        stage('Installation des dépendances') {
            steps {
                bat 'npm install'
            }
        }
        stage('Build') {
            steps {
                echo 'Build terminé avec succès !'
            }
        }
    }
}