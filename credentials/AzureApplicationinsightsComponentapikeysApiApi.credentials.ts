import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureApplicationinsightsComponentapikeysApiApi implements ICredentialType {
        name = 'N8nDevAzureApplicationinsightsComponentapikeysApiApi';

        displayName = 'Azure Applicationinsights Componentapikeys API';

        icon: Icon = { light: 'file:../nodes/AzureApplicationinsightsComponentapikeysApi/azure-applicationinsights-componentapikeys-api.png', dark: 'file:../nodes/AzureApplicationinsightsComponentapikeysApi/azure-applicationinsights-componentapikeys-api.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Applicationinsights Componentapikeys API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
