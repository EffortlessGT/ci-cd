
pipeline {
    agent any

    tools {
        nodejs 'NodeJS-26-LTS'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    triggers {
        pollSCM('H/5 * * * *')
    }

    stages {

        stage('1. Checkout') {
            steps {
                checkout scm

                echo 'Source code downloaded from GitHub.'

                sh 'git rev-parse --short HEAD'
            }
        }

        stage('2. Environment') {
            steps {
                sh '''
                    echo "Node version:"
                    node --version

                    echo "NPM version:"
                    npm --version
                '''
            }
        }

        stage('3. Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('4. TypeScript Validation') {
            steps {
                sh 'npx tsc --noEmit'
            }
        }

        stage('5. Production Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('6. Archive Build') {
            steps {
                archiveArtifacts(
                    artifacts: '.next/**',
                    excludes: '.next/cache/**',
                    fingerprint: true
                )
            }
        }
    }

    post {
        success {
            echo 'CI PIPELINE SUCCESSFUL!'
            echo 'Next.js production build completed.'
        }

        failure {
            echo 'CI PIPELINE FAILED!'
            echo 'Check the failed stage in Console Output.'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}
