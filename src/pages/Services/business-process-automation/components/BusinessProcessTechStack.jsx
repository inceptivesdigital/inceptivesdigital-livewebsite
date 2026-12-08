import React from 'react';
import StandardTechStack from '../../../../components/StandardTechStack';
import { TECH_LOGOS } from '../../../../utils/techLogoSvg';

const CATEGORIES = [
  {
    name: 'Automation Platforms',
    items: [
      { name: 'UiPath', img: TECH_LOGOS.uipath },
      { name: 'Automation Anywhere', img: TECH_LOGOS.automationAnywhere },
      { name: 'Blue Prism', img: TECH_LOGOS.bluePrism },
      { name: 'Microsoft Power Automate', img: TECH_LOGOS.powerAutomate },
      { name: 'ServiceNow', img: TECH_LOGOS.serviceNow },
    ],
  },
  {
    name: 'Low-Code and Integration Tools',
    items: [
      { name: 'Zapier', img: TECH_LOGOS.zapier },
      { name: 'Make', img: TECH_LOGOS.make },
      { name: 'n8n', img: TECH_LOGOS.n8n },
      { name: 'MuleSoft', img: TECH_LOGOS.mulesoft },
      { name: 'Boomi', img: TECH_LOGOS.boomi },
    ],
  },
  {
    name: 'Enterprise Systems',
    items: [
      { name: 'SAP', img: TECH_LOGOS.sap },
      { name: 'Oracle ERP', img: TECH_LOGOS.oracle },
      { name: 'Salesforce', img: TECH_LOGOS.salesforce },
      { name: 'Microsoft Dynamics', img: TECH_LOGOS.dynamics },
      { name: 'ServiceNow', img: TECH_LOGOS.serviceNow },
    ],
  },
  {
    name: 'Backend and API Engineering',
    items: [
      { name: 'Python', img: '/assets/mobile-app/python.jpg' },
      { name: 'Node.js', img: '/assets/mobile-app/node.jpg' },
      { name: 'FastAPI', img: '/assets/react-native/fastapi.jpg' },
      { name: 'REST APIs', img: '/assets/mobile-app/rest-api.jpg' },
      { name: 'GraphQL', img: '/assets/mobile-app/graphQL.jpg' },
    ],
  },
  {
    name: 'Cloud and Infrastructure',
    items: [
      { name: 'AWS', img: '/assets/mobile-app/aws.jpg' },
      { name: 'Google Cloud', img: '/assets/mobile-app/goole-cloud-platform.jpg' },
      { name: 'Azure', img: '/assets/react-native/microsoft-azure.jpg' },
      { name: 'Docker', img: '/assets/mobile-app/docker.jpg' },
      { name: 'Kubernetes', img: '/assets/react-native/kubernetes.jpg' },
    ],
  },
];

export default function BusinessProcessTechStack() {
  return (
    <StandardTechStack
      heading="Core Technologies We Use in Workflow Automation Systems"
      subtitle="Every platform is selected based on your existing enterprise stack, process requirements, and integration environment."
      categories={CATEGORIES}
    />
  );
}
