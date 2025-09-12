import { Connection, Client } from '@temporalio/client';
import { example } from './workflows';
import { TASK_QUEUE_NAME } from './shared';
import { nanoid } from 'nanoid';
import dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve(__dirname, '../.env'), override: true });

async function run() {

let connectionObj = {}
let namespace = 'default';


if (process.env.USE_CLOUD === 'Y') {
  connectionObj = {
    address: process.env.TEMPORAL_ADDRESS,
    tls: true,
    apiKey: process.env.TEMPORAL_API_KEY,
  }
  namespace = process.env.TEMPORAL_NAMESPACE as string;

} else {
  connectionObj = {
    address: 'localhost:7233',
  }
}

  // Connect to Temporal server
  const connection = await Connection.connect(connectionObj);
  

  const client = new Client({
    connection,
    namespace: namespace,
  });

  const handle = await client.workflow.start(example, {
    taskQueue: TASK_QUEUE_NAME,
    // type inference works! args: [name: string]
    args: ['Temporal'],
    // in practice, use a meaningful business ID, like customerId or transactionId
    workflowId: 'workflow-' + nanoid(),
  });
  console.log(`Started workflow ${handle.workflowId}`);

  // optional: wait for client result
  console.log(await handle.result()); // Hello, Temporal!
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
