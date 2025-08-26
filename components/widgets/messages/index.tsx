import clsx from 'clsx';
import { getMessagesWidget } from 'lib/marello';
import Card from './card';

export default async function MessagesWidget() {
  const messages = await getMessagesWidget();

  return <Card items={messages ? messages : []} />;
}
