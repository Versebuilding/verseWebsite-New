"""Exercise the actual embedded handlers against in-memory AWS services."""
import json
import os
from pathlib import Path
from unittest.mock import patch
import boto3
import yaml
from moto import mock_aws

template = yaml.BaseLoader
resources = yaml.load(Path(__file__).with_name('contact.yaml').read_text(), Loader=template)['Resources']

def load(name):
    scope = {}
    exec(resources[name]['Properties']['Code']['ZipFile'], scope)
    return scope

@mock_aws
def test():
    os.environ.update(AWS_DEFAULT_REGION='us-east-1', ORIGIN='https://verse-website.amplify.app',
                      MESSAGES='messages', LIMITS='limits')
    db = boto3.client('dynamodb')
    for table in ('limits', 'messages'):
        props = resources[table.capitalize()]['Properties']
        db.create_table(TableName=table, **{k: props[k] for k in ('KeySchema','AttributeDefinitions','BillingMode')})
    os.environ['TOPIC'] = boto3.client('sns').create_topic(Name='team')['TopicArn']
    submit, notify = load('Submit'), load('Notify')

    def send(ip='192.0.2.1', **kw):
        data = dict(email='example@example.org', intent='general', message='Test', elapsed=3000)
        data.update(kw)
        event = dict(headers={'origin':os.environ['ORIGIN'],'content-type':'application/json'},
                     requestContext={'http':{'sourceIp':ip}},body=json.dumps(data))
        return submit['handler'](event,None)['statusCode']

    assert submit['handler']({},None)['statusCode'] == 403
    assert send(company='bot') == send(email='invalid') == send(message=' '*10) == 400
    assert send() == send() == send(elapsed=100,message='fast') == 200
    assert send(message='fourth') == 429
    assert send('192.0.2.2',message='https://example.org '*6) == 200
    rows = db.scan(TableName='messages')['Items']
    assert len(rows) == 3
    with patch.object(notify['sns'],'publish',wraps=notify['sns'].publish) as publish:
        for row in rows:
            notify['handler']({'Records':[{'eventName':'INSERT','dynamodb':{'NewImage':row}}]},None)
        assert publish.call_count == 1
    assert sorted(row['notification']['S'] for row in db.scan(TableName='messages')['Items']) == ['held','held','published']
    print('Contact tests passed')

if __name__ == '__main__':
    test()
