# Deploy the contact form

1. Sign in to the organization’s AWS console. Choose the Amplify app’s region. Open CloudFormation → Stacks → Create stack → With new resources (standard). Select Choose an existing template → Upload a template file and choose `aws/contact.yaml`. Click Next.
2. Name the stack `verse-contact`. Enter the team inbox under TeamEmail. Keep SiteOrigin as `https://verse-website.amplify.app` without a trailing slash. If your browser redirects to another hostname, use its exact origin. Keep the remaining defaults, acknowledge IAM role creation and submit. If creation fails, look under Events for the first CREATE_FAILED reason.
3. Open the Amazon SNS confirmation email and click Confirm subscription. In SNS → Subscriptions verify that the address is confirmed. Until then SNS cannot deliver alerts. Only subscribe trusted recipients because alerts include message content.
4. After CREATE_COMPLETE, open Outputs. Copy ContactUrl including /contact. Keep MessageTable handy.
5. From the repository root run `python3 aws/package.py` and paste ContactUrl when prompted. This uses the existing out/ build. On a fresh checkout or after frontend edits run `npm ci` and `npm run build` first. The public API address is the only configuration in the ZIP. Never put credentials there.
6. In Amplify open the existing app and manually redeploy the same branch using verse-contact.zip. Upload the ZIP directly. The generic verse-website.zip is the email-only fallback. Repeat step 5 for every new build.
7. Visit https://verse-website.amplify.app/contact-us/ and submit a unique test message. Check the team inbox and DynamoDB → Explore items → the MessageTable output. A repeated identical message within 15 minutes should return success without adding another row. Check that a message containing five https:// links is held for review without sending email. Use a test address and avoid sensitive data.
8. Check the table regularly for status review and notification pending. Published means SNS accepted the notification, not confirmed inbox delivery. Lambda retries stream failures up to five times and delivery can repeat. For persistent failures check Lambda → Monitor → CloudWatch logs. Reply to the submitted address, not the SNS sender. For a small table use an unfiltered scan count across all pages for total submissions including held messages. Unique senders require deduplicating email addresses.

The API is public. Origin checks help browsers but can be spoofed. It allows three valid attempts per hashed IP per fixed 15-minute window, including duplicates. Shared networks may hit this limit. Rate and duplicate records expire automatically. Invalid and honeypot submissions are discarded. Timing is client-reported. These checks cannot block every bot. Configure AWS billing alerts and review access and retention for the table and mailbox. Messages have no automatic expiry and the table survives stack deletion. Update the existing stack for changes to avoid creating a second table.

Local tests with uv

```sh
uv run --with cfn-lint cfn-lint aws/contact.yaml
uv run --with 'moto[dynamodb,sns]' --with pyyaml python aws/test_contact.py
```
