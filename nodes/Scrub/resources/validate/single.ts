import type { INodeProperties } from 'n8n-workflow';

const showOnlyForValidateSingle = {
	operation: ['single'],
	resource: ['validate'],
};

export const validateSingle: INodeProperties[] = [
	{
		displayName: 'Email',
		name: 'email',
		type: 'string',
		default: '',
		required: true,
		displayOptions: {
			show: showOnlyForValidateSingle,
		},
    placeholder: "name@email.com",
		description: 'Single email to validate',
		routing: {
			send: {
				type: 'query',
				property: 'email',
			},
		},
	},
];
