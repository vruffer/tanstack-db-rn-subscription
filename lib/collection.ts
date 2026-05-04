import { queryCollectionOptions } from '@tanstack/query-db-collection';
import { createCollection } from '@tanstack/react-db';
import { QueryClient } from '@tanstack/react-query';

const client = new QueryClient();

export const facts = createCollection(
  queryCollectionOptions({
    queryClient: client,
    queryFn: async () => {
      const results = await fetch('https://dogapi.dog/api/v2/facts?limit=5');
      const json = await results.json();
      return json.data as {
        id: string;
        type: 'fact';
        attributes: { body: string };
      }[];
    },
    getKey: (i) => i.id,
    queryKey: ['facts'],
    syncMode: 'on-demand',
  }),
);

export function addListeners() {
  facts.on('status:change', (event) =>
    console.log('facts status change', event.status),
  );
  facts.on('subscribers:change', (event) =>
    console.log(
      `facts sub change, prev: ${event.previousSubscriberCount}, cur: ${event.subscriberCount}`,
    ),
  );
}

addListeners();
