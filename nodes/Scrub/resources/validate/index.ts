import type { INodeProperties } from 'n8n-workflow';
import { validateSingle } from './single';
import { validateBulk } from './bulk';

const showOnlyForValidations = {
	resource: ['validate'],
};

export const validateEmails: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForValidations,
		},
		options: [
			{
				name: 'Single',
				value: 'single',
				action: 'Validate single',
				description: 'Validate single email',
				routing: {
					request: {
						method: 'POST',
						url: '=/validate/single',
					},
				},
			},
			{
				name: 'Bulk',
				value: 'bulk',
				action: 'Validate bulk',
				description: 'Validate bulk emails',
				routing: {
					request: {
						method: 'POST',
						url: '=/validate/bulk',
					},
				},
			},
		],
		default: 'single',
	},
	...validateSingle,
	...validateBulk,
];
