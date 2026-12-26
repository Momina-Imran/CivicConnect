pipeline {
  agent any
  triggers { githubPush() }
  environment {
    IMAGE = 'mominaaa/civicconnect'
    KUBECONFIG = '/var/lib/jenkins/.kube/config'
  }
  stages {
    stage('Build') { steps { sh 'docker build -t $IMAGE:$BUILD_NUMBER .' } }
    stage('Push') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub', usernameVariable: 'U', passwordVariable: 'P')]) {
          sh 'echo "$P" | docker login -u "$U" --password-stdin && docker push $IMAGE:$BUILD_NUMBER'
        }
      }
    }
    stage('Deploy') {
      steps {
        sh 'kubectl set image deployment/web-server web=$IMAGE:$BUILD_NUMBER'
        sh 'kubectl rollout status deployment/web-server --timeout=180s'
      }
    }
  }
}
