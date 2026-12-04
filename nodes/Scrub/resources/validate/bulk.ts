import type { INodeProperties } from 'n8n-workflow';

const showOnlyForValidateBulk = {
	operation: ['bulk'],
	resource: ['validate'],
};

export const validateBulk: INodeProperties[] = [
	{
		displayName: 'Emails',
		name: 'emails',
		type: 'json',
		typeOptions: {
			rows: 5,
		},
		default: '[]',
		required: true,
		placeholder: '["a@example.com", "b@example.com"]',
		displayOptions: {
			show: showOnlyForValidateBulk,
		},
		description: 'JSON array of email strings to validate',
		routing: {
			send: {
				type: 'body',
				property: 'emails',
				value: '={{ typeof $value === "string" ? JSON.parse($value) : $value }}',
			},
		},
	},
	{
		displayName: 'Response Mode',
		name: 'response_mode',
		type: 'options',
		options: [
			{
				name: 'All',
				value: 'all',
			},
			{
				name: 'Valid Only',
				value: 'valid',
			},
			{
				name: 'Invalid Only',
				value: 'invalid',
			},
		],
		default: 'all',
		displayOptions: {
			show: showOnlyForValidateBulk,
		},
		description: 'Which validation results to return in the response',
		routing: {
			send: {
				type: 'body',
				property: 'response_mode',
			},
		},
	},
	{
		displayName: 'Dedupe',
		name: 'dedupe',
		type: 'boolean',
		default: true,
		displayOptions: {
			show: showOnlyForValidateBulk,
		},
		description: 'Whether to remove duplicate email addresses before validating',
		routing: {
			send: {
				type: 'body',
				property: 'dedupe',
			},
		},
	},
];
