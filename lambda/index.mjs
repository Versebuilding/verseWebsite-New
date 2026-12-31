import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb'
import { SNSClient, PublishCommand } from '@aws-sdk/client-sns'
import { contact } from './contact.mjs'

const db = DynamoDBDocumentClient.from(new DynamoDBClient({}))
const sns = new SNSClient({})

function save(Item) {
  return db.send(new PutCommand({
    TableName: 'WebsiteContactMessage',
    Item,
    ConditionExpression: 'attribute_not_exists(messageid)',
  }))
}

function notify(item) {
  return sns.send(new PublishCommand({
    TopicArn: process.env.TOPIC_ARN,
    Subject: 'versebuilding.com - New Contact Message',
    Message: [
      'Message ID: ' + item.messageid,
      'Intent: ' + item.intent,
      'Name: ' + (item.name || 'n/a'),
      'Email: ' + item.email,
      item.category && 'Category: ' + item.category,
      item.platform && 'Platform: ' + item.platform,
      item.links && 'Links: ' + item.links,
      '\nMessage:\n' + item.message,
    ].filter(Boolean).join('\n'),
  }))
}

export const handler = event => contact(event, {
  secret: process.env.ALTCHA_SECRET, save, notify,
})
