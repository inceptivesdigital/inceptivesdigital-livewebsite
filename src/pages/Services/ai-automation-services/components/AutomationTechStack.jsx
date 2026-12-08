import React from 'react';
import StandardTechStack from '../../../../components/StandardTechStack';
import { TECH_LOGOS } from '../../../../utils/techLogoSvg';

const CATEGORIES = [
  {
    name: 'Frameworks and Libraries',
    items: [
      { name: 'Python', img: '/assets/mobile-app/python.jpg' },
      { name: 'Node.js', img: '/assets/mobile-app/node.jpg' },
      { name: 'FastAPI', img: '/assets/react-native/fastapi.jpg' },
      { name: 'Flask', img: '/assets/dating/tech/flask.svg' },
      { name: 'UiPath', img: TECH_LOGOS.uipath },
      { name: 'Automation Anywhere', img: TECH_LOGOS.automationAnywhere },
      { name: 'Blue Prism', img: TECH_LOGOS.bluePrism },
      { name: 'Airflow', img: TECH_LOGOS.airflow },
      { name: 'Prefect', img: TECH_LOGOS.prefect },
    ],
  },
  {
    name: 'ML & AI Models',
    items: [
      { name: 'XGBoost', img: TECH_LOGOS.xgboost },
      { name: 'Random Forest', img: TECH_LOGOS.randomForest },
      { name: 'CatBoost', img: TECH_LOGOS.catboost },
      { name: 'scikit-learn', img: '/assets/react-native/scikit-learn.jpg' },
      { name: 'Hugging Face Transformers', img: '/assets/react-native/hugging-face.jpg' },
      { name: 'Custom LLMs', img: '/assets/mobile-app/openai.png' },
      { name: 'Reinforcement Learning', img: '/assets/mobile-app/AI-and-machine-learning-1.svg' },
    ],
  },
  {
    name: 'Vector Databases & Search',
    items: [
      { name: 'Pinecone', img: TECH_LOGOS.pinecone },
      { name: 'Weaviate', img: TECH_LOGOS.weaviate },
      { name: 'FAISS', img: TECH_LOGOS.faiss },
      { name: 'ChromaDB', img: TECH_LOGOS.chromadb },
      { name: 'Elasticsearch', img: TECH_LOGOS.elasticsearch },
    ],
  },
  {
    name: 'MLOps & Monitoring',
    items: [
      { name: 'MLflow', img: TECH_LOGOS.mlflow },
      { name: 'Kubeflow', img: TECH_LOGOS.kubeflow },
      { name: 'DVC', img: TECH_LOGOS.dvc },
      { name: 'Airflow', img: TECH_LOGOS.airflow },
      { name: 'Custom monitoring pipelines', img: '/assets/mobile-app/monitor.svg' },
    ],
  },
  {
    name: 'Cloud & Infrastructure',
    items: [
      { name: 'AWS SageMaker', img: TECH_LOGOS.awsSageMaker },
      { name: 'AWS Lambda', img: TECH_LOGOS.awsLambda },
      { name: 'AWS EC2', img: '/assets/mobile-app/aws.jpg' },
      { name: 'Google Vertex AI', img: TECH_LOGOS.vertexAi },
      { name: 'Google GKE', img: '/assets/mobile-app/goole-cloud-platform.jpg' },
      { name: 'Azure ML', img: TECH_LOGOS.azureMl },
      { name: 'Azure AKS', img: '/assets/react-native/microsoft-azure.jpg' },
      { name: 'Docker', img: '/assets/mobile-app/docker.jpg' },
      { name: 'Kubernetes', img: '/assets/react-native/kubernetes.jpg' },
      { name: 'Serverless architectures', img: '/assets/mobile-app/Cloud-Integration-1.svg' },
    ],
  },
];

export default function AutomationTechStack() {
  return (
    <StandardTechStack
      heading="AI Automation Frameworks and Infrastructure Behind Our Development Services"
      subtitle="The frameworks, models, and infrastructure behind every AI automation system we have built and deployed in production."
      categories={CATEGORIES}
    />
  );
}
