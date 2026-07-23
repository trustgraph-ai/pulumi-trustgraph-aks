
import * as cognitiveservices from "@pulumi/azure-native/cognitiveservices";
import { resourceGroup } from './resource-group';
import { azureProvider } from './azure-provider';
import { aiHub, aiProject } from './ai-project';
import { llmQuota } from './config';

export const gpt51 = new cognitiveservices.Deployment(
    "gpt-51-deployment",
    {
        deploymentName: "gpt-51",
        accountName: aiHub.name,
        resourceGroupName: resourceGroup.name,
        sku: {
            name: "GlobalStandard",
            capacity: llmQuota,
        },
        properties: {
            model: {
                format: "OpenAI",
                name: "gpt-5.1",
                version: "2025-11-13",
            },
        },
    },
    {
        provider: azureProvider,
        parent: aiHub,
        dependsOn: [aiProject],
    }
);
