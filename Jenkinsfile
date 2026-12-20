pipeline {
  agent any

  tools {
    nodejs 'node20'   // configure a NodeJS installation named "node20" in Jenkins
  }

  parameters {
    choice(name: 'TAGS', choices: ['', '@smoke', '@ui', '@api', '@e2e'], description: 'Cucumber tag filter (empty = all)')
  }

  environment {
    CI = 'true'
  }

  stages {
    stage('Install') {
      steps {
        sh 'npm ci'
        sh 'npx playwright install --with-deps chromium'
      }
    }
    stage('Type check') {
      steps {
        sh 'npm run typecheck'
      }
    }
    stage('Test') {
      steps {
        script {
          def tagArg = params.TAGS ? "--tags ${params.TAGS}" : ''
          sh "npx cucumber-js ${tagArg}"
        }
      }
    }
  }

  post {
    always {
      allure results: [[path: 'allure-results']]   // requires the Allure Jenkins plugin
      archiveArtifacts artifacts: 'reports/**', allowEmptyArchive: true
    }
  }
}
