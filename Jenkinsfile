pipeline {
    agent any

    options {
        disableConcurrentBuilds()
    }

    triggers {
        // Jenkins is reachable only from my IP, so GitHub webhooks cannot reach it. Poll instead.
        pollSCM('H/2 * * * *')
    }

    environment {
        APP   = 'inventory-api'
        IMAGE = "inventory-api:${env.BUILD_NUMBER}"
    }

    // npm runs in a container so it uses the same Node version as the production image.
    stages {
        stage('Install Dependencies') {
            steps {
                sh '''
                    docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp \\
                        -v "$WORKSPACE:/app" -w /app node:24-alpine npm ci
                '''
            }
        }
        stage('Test') {
            steps {
                sh '''
                    docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp \\
                        -v "$WORKSPACE:/app" -w /app node:24-alpine npm test
                '''
            }
        }
        stage('Build Docker Image') {
            steps {
                sh 'docker build -t "$IMAGE" .'
            }
        }
        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f "$APP" || true
                    docker run -d --name "$APP" --restart unless-stopped -p 3000:3000 "$IMAGE"
                    curl -fsS --retry 10 --retry-delay 2 --retry-all-errors http://localhost:3000/health
                '''
            }
        }
    }

    post {
        success { echo "Deployed ${env.IMAGE}" }
        failure { echo 'Pipeline failed. Stages after the failed one were skipped.' }
    }
}
