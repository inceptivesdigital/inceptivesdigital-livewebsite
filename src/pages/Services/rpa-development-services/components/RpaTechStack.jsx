import React from 'react';
import StandardTechStack from '../../../../components/StandardTechStack';
import { TECH_LOGOS } from '../../../../utils/techLogoSvg';

const CATEGORIES = [
  {
    name: 'Core RPA Platforms',
    items: [
      { name: 'UiPath', img: TECH_LOGOS.uipath },
      { name: 'Automation Anywhere', img: TECH_LOGOS.automationAnywhere },
      { name: 'Blue Prism', img: TECH_LOGOS.bluePrism },
      { name: 'Microsoft Power Automate', img: TECH_LOGOS.powerAutomate },
    ],
  },
  {
    name: 'Programming & Automation Logic',
    items: [
      { name: 'Python', img: '/assets/mobile-app/python.jpg' },
      { name: 'Node.js', img: '/assets/mobile-app/node.jpg' },
      { name: 'JavaScript', img: '/assets/mobile-app/javascript.png' },
      { name: 'REST APIs', img: '/assets/mobile-app/rest-api.jpg' },
      { name: 'GraphQL', img: '/assets/mobile-app/graphQL.jpg' },
    ],
  },
  {
    name: 'System Integration Layer',
    items: [
      { name: 'API Integrations', img: '/assets/mobile-app/Third-Part-Integration-1.svg' },
      { name: 'Webhooks', img: '/assets/mobile-app/Real-Time-sync.svg' },
      { name: 'ERP/CRM Connectors', img: TECH_LOGOS.salesforce },
      { name: 'Database Connectivity Layers', img: TECH_LOGOS.dbConnectivity },
    ],
  },
  {
    name: 'Document Processing',
    items: [
      { name: 'OCR Engines', img: TECH_LOGOS.ocr },
      { name: 'Document Parsing Systems', img: TECH_LOGOS.docParsing },
      { name: 'Intelligent Data Extraction Tools', img: TECH_LOGOS.dataExtraction },
    ],
  },
  {
    name: 'Data & Storage',
    items: [
      { name: 'PostgreSQL', img: '/assets/mobile-app/postgreSQL.jpg' },
      { name: 'MySQL', img: '/assets/mobile-app/mySql.jpg' },
      { name: 'MongoDB', img: '/assets/mobile-app/mongoDB.jpg' },
      { name: 'Redis', img: '/assets/mobile-app/redis.jpg' },
    ],
  },
  {
    name: 'Cloud & Infrastructure',
    items: [
      { name: 'AWS', img: '/assets/mobile-app/aws.jpg' },
      { name: 'Google Cloud', img: '/assets/mobile-app/goole-cloud-platform.jpg' },
      { name: 'Microsoft Azure', img: '/assets/react-native/microsoft-azure.jpg' },
      { name: 'Docker', img: '/assets/mobile-app/docker.jpg' },
      { name: 'Kubernetes', img: '/assets/react-native/kubernetes.jpg' },
    ],
  },
  {
    name: 'Monitoring & Execution Control',
    items: [
      { name: 'Workflow Logging Systems', img: TECH_LOGOS.logging },
      { name: 'Error Tracking Tools', img: '/assets/backend-api/sentry.jpg' },
      { name: 'Automation Monitoring Dashboards', img: '/assets/mobile-app/monitor.svg' },
    ],
  },
];

export default function RpaTechStack() {
  return (
    <StandardTechStack
      heading="RPA Development Stack and Automation Infrastructure"
      subtitle="Technologies used to build and deploy workflow automation systems across tools, workflows, and execution environments."
      categories={CATEGORIES}
    />
  );
}
