
pipeline {
    agent any

    tools {
        nodejs 'NodeJS-26-LTS'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    triggers {
        pollSCM('H/5 * * * *')
    }

    environment {
        APP_NAME = 'ci-cd-nextjs'
        APP_PORT = '3000'
        HEALTH_URL = 'http://127.0.0.1:3000/'
    }

    stages {

        stage('1. Checkout') {
            steps {
                checkout scm
                sh 'git rev-parse --short HEAD'
            }
        }

        stage('2. Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('3. TypeScript Validation') {
            steps {
                sh 'npx tsc --noEmit'
            }
        }

        stage('4. Production Build') {
            steps {
                sh '''
                    npm run build

                    test -f .next/standalone/server.js

                    echo "Standalone build verified."
                '''
            }
        }

        stage('5. Archive Build') {
            steps {
                archiveArtifacts(
                    artifacts: '.next/standalone/**',
                    fingerprint: true
                )
            }
        }

        stage('6. Deploy') {
            steps {
                script {

                    def deployRoot =
                        "${env.HOME}/nextjs-deployment"

                    def releaseDir =
                        "${deployRoot}/releases/${env.BUILD_NUMBER}"

                    def currentLink =
                        "${deployRoot}/current"

                    def ecosystemFile =
                        "${deployRoot}/ecosystem.config.cjs"

                    def previousRelease = sh(
                        script: """
                            if [ -L '${currentLink}' ]; then
                                readlink '${currentLink}'
                            fi
                        """,
                        returnStdout: true
                    ).trim()

                    def nodeBin = sh(
                        script: 'which node',
                        returnStdout: true
                    ).trim()

                    env.DEPLOY_ROOT = deployRoot
                    env.CURRENT_LINK = currentLink
                    env.ECOSYSTEM_FILE = ecosystemFile
                    env.PREVIOUS_RELEASE = previousRelease
                    env.DEPLOY_SWITCHED = 'false'

                    // Prepare the release package.

                    sh """
                        set -eu

                        mkdir -p '${deployRoot}/releases'

                        rm -rf '${releaseDir}'

                        mkdir -p '${releaseDir}'

                        cp -R .next/standalone/. '${releaseDir}/'

                        mkdir -p '${releaseDir}/.next'

                        if [ -d .next/static ]; then
                            cp -R .next/static '${releaseDir}/.next/'
                        fi

                        if [ -d public ]; then
                            cp -R public '${releaseDir}/'
                        fi

                        test -f '${releaseDir}/server.js'
                    """

                    // Create the PM2 ecosystem configuration.

                    writeFile(
                        file: ecosystemFile,
                        text: """
module.exports = {
    apps: [{
        name: '${env.APP_NAME}',
        script: 'server.js',
        cwd: '${currentLink}',
        interpreter: '${nodeBin}',
        instances: 1,
        exec_mode: 'fork',
        autorestart: true,
        max_restarts: 10,
        restart_delay: 3000,
        env: {
            NODE_ENV: 'production',
            HOSTNAME: '127.0.0.1',
            PORT: '${env.APP_PORT}'
        }
    }]
};
"""
                    )

                    // Atomically activate the new release.

                    sh """
                        python3 - '${releaseDir}' '${currentLink}' <<'PY'
import os
import sys

release, current = sys.argv[1:]

temporary = current + ".new"

try:
    os.unlink(temporary)
except FileNotFoundError:
    pass

os.symlink(release, temporary)
os.replace(temporary, current)
PY
                    """

                    env.DEPLOY_SWITCHED = 'true'

                    // Start or restart the application.

                    sh """
                        set -eu

                        pm2 startOrRestart \
                            '${ecosystemFile}' \
                            --update-env

                        pm2 status
                    """
                }
            }
        }

        stage('7. Health Check') {
            steps {
                sh '''
                    set -eu

                    attempt=1
                    max_attempts=30

                    while [ "$attempt" -le "$max_attempts" ]; do

                        if curl --silent --fail \
                            --max-time 2 \
                            "$HEALTH_URL" >/dev/null; then

                            echo "Application health check passed."
                            exit 0
                        fi

                        echo "Waiting for application..."

                        sleep 2
                        attempt=$((attempt + 1))
                    done

                    echo "Application health check failed."

                    pm2 logs "$APP_NAME" \
                        --lines 50 \
                        --nostream || true

                    exit 1
                '''
            }
        }
    }

    post {

        success {
            echo 'CI/CD DEPLOYMENT SUCCESSFUL!'

            sh '''
                pm2 save
                pm2 status
            '''
        }

        failure {
            echo 'Pipeline failed. Checking rollback.'

            script {

                if (env.DEPLOY_SWITCHED == 'true') {

                    if (env.PREVIOUS_RELEASE?.trim()) {

                        echo 'Restoring previous release.'

                        sh """
                            python3 - '${env.PREVIOUS_RELEASE}' '${env.CURRENT_LINK}' <<'PY'
import os
import sys

target, current = sys.argv[1:]

temporary = current + ".rollback"

try:
    os.unlink(temporary)
except FileNotFoundError:
    pass

os.symlink(target, temporary)
os.replace(temporary, current)
PY

                            pm2 startOrRestart \
                                '${env.ECOSYSTEM_FILE}' \
                                --update-env

                            pm2 save
                        """

                    } else {

                        echo 'No previous release exists.'

                        sh """
                            pm2 delete '${env.APP_NAME}' || true

                            python3 - '${env.CURRENT_LINK}' <<'PY'
import os
import sys

try:
    os.unlink(sys.argv[1])
except FileNotFoundError:
    pass
PY
                        """
                    }
                }
            }
        }

        always {
            echo 'Deployment pipeline execution completed.'
        }
    }
}
