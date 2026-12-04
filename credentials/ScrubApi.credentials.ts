import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ScrubApi implements ICredentialType {
	name = 'scrubApi';

	displayName = 'Scrub API';

	icon: Icon = { light: 'file:../icons/scrub.svg', dark: 'file:../icons/scrub.dark.svg' };

	documentationUrl =
		'https://thescrub.app/docs#api-keys';

	properties: INodeProperties[] = [
		{
			displayName: 'Api Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				"X-API-Key": '={{$credentials?.apiKey}}'
			}
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.thescrub.app',
			url: '/v1/context',
			method: 'GET',
		},
	};
}
