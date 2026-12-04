import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { validateEmails } from './resources/validate';

export class Scrub implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Scrub',
		name: 'scrub',
		icon: { light: 'file:../../icons/scrub.svg', dark: 'file:../../icons/scrub.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Validate emails using Scrub',
		defaults: {
			name: 'Scrub',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'scrubApi',
				required: true,
				displayOptions: {
					show: {
						authentication: ['apiKey'],
					},
				},
			},	
		],
		requestDefaults: {
			baseURL: 'https://api.thescrub.app/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Authentication',
				name: 'authentication',
				type: 'options',
				options: [
					{
						name: 'Api Key',
						value: 'apiKey',
					},
				],
				default: 'apiKey',
			},
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Validate',
						value: 'validate',
					}
				],
				default: 'validate',
			},
      ...validateEmails,
		],
	};

	methods = {
	};
}
