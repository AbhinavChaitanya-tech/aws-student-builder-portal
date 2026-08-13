import faq from "../documents/01-onboarding-faq.md?raw";
import awsAccount from "../documents/02-aws-account-setup.md?raw";
import builderCenter from "../documents/03-builder-center-publish.md?raw";
import bedrock from "../documents/04-bedrock-starter.md?raw";
import hackathon from "../documents/05-hackathon-rules.md?raw";
import workshops from "../documents/06-workshop-index.md?raw";
import lambda from "../documents/07-lambda-patterns.md?raw";
import community from "../documents/08-sbg-community.md?raw";

const documents = [
  {
    id: "01",
    name: "01-onboarding-faq.md",
    title: "New Member FAQ",
    content: faq,
  },
  {
    id: "02",
    name: "02-aws-account-setup.md",
    title: "AWS Account Setup",
    content: awsAccount,
  },
  {
    id: "03",
    name: "03-builder-center-publish.md",
    title: "Publish on AWS Builder Center",
    content: builderCenter,
  },
  {
    id: "04",
    name: "04-bedrock-starter.md",
    title: "Getting Started with Amazon Bedrock",
    content: bedrock,
  },
  {
    id: "05",
    name: "05-hackathon-rules.md",
    title: "Hackathon Rule Book",
    content: hackathon,
  },
  {
    id: "06",
    name: "06-workshop-index.md",
    title: "Workshop Index",
    content: workshops,
  },
  {
    id: "07",
    name: "07-lambda-patterns.md",
    title: "Serverless API Patterns",
    content: lambda,
  },
  {
    id: "08",
    name: "08-sbg-community.md",
    title: "About AWS Student Builder Groups",
    content: community,
  },
];

export default documents;