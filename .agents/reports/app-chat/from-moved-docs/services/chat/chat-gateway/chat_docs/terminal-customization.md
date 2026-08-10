# Terminal Customization Options

We can customize the user-facing terminal experience at three levels: visual branding, command workflow, and execution safety.

## Current Repo Hooks

The closest existing terminal surface is the mock operations terminal in `apps/sandbox/src/pages/tools/UbuntuServerAccessPage.tsx`. It already has server presets, a command draft, terminal history, and fake queue behavior.

The chat composer also has a command model in `apps/chat-app/src/app/hooks/useMessageComposer.ts`, with slash commands wired through `apps/chat-app/chat_components/ChatArea.tsx`.

## Best Customizations

### Branded Terminal UI

Add workspace themes for prompt color, font size, density, cursor style, status chips, tab titles, server labels, and dark/light modes. This is mostly CSS and preference state.

### Command Presets

Offer app-aware commands such as:

- `deploy frontend`
- `restart chat-gateway`
- `tail logs`
- `run qa`
- `open tmux`
- `check health`

### Command Palette Integration

Let users hit `Cmd/Ctrl+K`, type a command, and send it into the terminal or chat composer. The repo already has command palette patterns and slash-command plumbing.

### Context-Aware Prompt

Make the prompt reflect the selected environment:

```text
prod:srv-01 /srv/wa-aas $
staging:bastion ~/app $
crm-workspace chat-gateway $
```

### Safe Execution Modes

Before supporting real shell execution, add command states such as:

- `preview`
- `requires approval`
- `read-only`
- `dangerous`
- `admin-only`

This keeps users from accidentally running destructive commands.

### Terminal Sessions

Add named sessions such as `prod-web`, `model-evals`, and `staging-shell`, with persisted scrollback, reconnect state, and the last command run.

### Smart Output Rendering

Recognize logs, errors, URLs, file paths, ports, test results, and deployment status. Make them clickable or visually grouped instead of rendering everything as plain text.

### User Preferences

Persist terminal settings per user or workspace:

- Default server
- Preferred shell
- Startup command
- Font size
- Command aliases
- Whether Enter executes or inserts a newline

## Pragmatic Build Path

Start by upgrading the existing sandbox terminal UI into a reusable `TerminalPanel` component, then wire it to the chat command model. After that, add a backend command runner only for approved allowlisted commands.

That gives users a polished terminal experience before taking on the security risk of arbitrary shell execution.
