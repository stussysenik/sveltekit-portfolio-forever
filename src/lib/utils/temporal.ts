import { convex } from './convex';

export interface WorkflowEvent {
	id: string;
	timestamp: number;
	type: 'WorkflowStarted' | 'ActivityScheduled' | 'ActivityCompleted' | 'WorkflowCompleted' | 'WorkflowFailed';
	details: string;
}

export class TemporalSim {
	private static history: WorkflowEvent[] = [];

	static getHistory(): WorkflowEvent[] {
		if (typeof window !== 'undefined') {
			try {
				const stored = localStorage.getItem('temporal:history');
				if (stored) {
					this.history = JSON.parse(stored);
				}
			} catch (e) {
				console.error('Failed to read temporal history:', e);
			}
		}
		return this.history;
	}

	private static logEvent(type: WorkflowEvent['type'], details: string) {
		const event: WorkflowEvent = {
			id: Math.random().toString(36).substring(2, 9),
			timestamp: Date.now(),
			type,
			details
		};
		this.history.push(event);
		if (typeof window !== 'undefined') {
			try {
				localStorage.setItem('temporal:history', JSON.stringify(this.history));
				window.dispatchEvent(new CustomEvent('temporal:history-updated', { detail: this.history }));
			} catch (e) {
				console.error('Failed to save temporal event:', e);
			}
		}
		console.log(`[Temporal.io Sim] [${type}] ${details}`);
	}

	static async executeWorkflow<T>(
		workflowName: string,
		workflowId: string,
		workflowFn: () => Promise<T>
	): Promise<T> {
		this.logEvent('WorkflowStarted', `Workflow: ${workflowName} (ID: ${workflowId})`);
		try {
			const result = await workflowFn();
			this.logEvent('WorkflowCompleted', `Workflow ${workflowName} completed.`);
			return result;
		} catch (error: any) {
			this.logEvent('WorkflowFailed', `Workflow ${workflowName} failed: ${error?.message || error}`);
			throw error;
		}
	}

	static async executeActivity<T>(
		activityName: string,
		activityFn: () => Promise<T>
	): Promise<T> {
		this.logEvent('ActivityScheduled', `Activity: ${activityName}`);
		try {
			const result = await activityFn();
			this.logEvent('ActivityCompleted', `Activity ${activityName} completed.`);
			return result;
		} catch (error: any) {
			console.error(`Activity ${activityName} failed:`, error);
			throw error;
		}
	}
}

/**
 * Temporal Workflow for changing a work card color.
 * Uses activities for validation and writing to the Convex database.
 */
export async function changeWorkColorWorkflow(workTitle: string, color: string) {
	const workflowId = `color-${workTitle.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}`;
	return await TemporalSim.executeWorkflow(
		'changeWorkColorWorkflow',
		workflowId,
		async () => {
			// Activity 1: Validate color input
			const isValid = await TemporalSim.executeActivity('validateColorActivity', async () => {
				const validColors = ['#ff8c00', '#007acc', '#22c55e', '#a855f7', '#ec4899', ''];
				return validColors.includes(color);
			});

			if (!isValid) {
				throw new Error(`Unsupported color format or value: ${color}`);
			}

			// Activity 2: Update Convex database
			await TemporalSim.executeActivity('writeToConvexStoreActivity', async () => {
				convex.setWorkColor(workTitle, color);
			});

			return { success: true, workTitle, color };
		}
	);
}
