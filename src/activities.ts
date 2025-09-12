//Temporal Activities are functions that are executed by the Temporal worker.
//They are used to perform the actual work of the workflow.
//They are defined in the activities.ts file.
//They are imported in the worker.ts and workflows.ts files.
//They are executed by the Temporal worker.
//They are executed in the same process as the workflow.


export async function greet(name: string): Promise<string> {
  return `Hello, ${name}!`;
}
