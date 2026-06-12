import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureApplicationinsightsComponentapikeysApi implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Applicationinsights Componentapikeys API',
                name: 'N8nDevAzureApplicationinsightsComponentapikeysApi',
                icon: { light: 'file:./azure-applicationinsights-componentapikeys-api.png', dark: 'file:./azure-applicationinsights-componentapikeys-api.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure App Insights client for component API keys',
                defaults: { name: 'Azure Applicationinsights Componentapikeys API' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureApplicationinsightsComponentapikeysApiApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
