# fernand-cli

CLI for AI agents to interact with the [Fernand](https://getfernand.com) support system.

## Setup

```bash
npm install
npm run build
```

## Authentication

Set your API key via environment variable or flag:

```bash
export FERNAND_API_KEY=your-key-here
# or
fernand --api-key your-key-here conversations list
```

## Commands

### Conversations
```bash
fernand conversations list [--limit N] [--search Q] [--cursor C] [--order priority|oldest|newest|longest]
fernand conversations get <id>
fernand conversations update <id> [--status OPENED|CLOSED|SPAM|SNOOZED] [--agent-id ID]
fernand conversations delete <id>
fernand conversations compose --channel-id ID --to EMAIL --subject S --content HTML --agent-id ID
fernand conversations bulk --ids 1,2,3 [--status S] [--agent-id ID] [--tag T] [--untag T]
```

### Messages
```bash
fernand messages list <conversation-id> [--before TIMESTAMP] [--limit N]
fernand messages reply <conversation-id> --content HTML --agent-id ID [--delay N]
fernand messages delete <conversation-id> <message-id>
```

### Notes
```bash
fernand notes add <conversation-id> --message HTML
fernand notes update <conversation-id> <note-id> --message HTML
fernand notes delete <conversation-id> <note-id>
```

### Tags
```bash
fernand tags list
fernand tags create --name NAME
fernand tags add <conversation-id> --tag TAG
fernand tags remove <conversation-id> --tag TAG
```

### Contacts
```bash
fernand contacts search [--query Q] [--limit N]
fernand contacts get <id>
fernand contacts update <id> --name NAME
```

### Agents
```bash
fernand agents list
```

## Output

All output is JSON to stdout. Errors are JSON to stderr.
