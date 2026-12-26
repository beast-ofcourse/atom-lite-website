export type DocSection = {
  heading: string;
  body?: string[];
  list?: string[];
  code?: string;
};

export type DocPage = {
  slug: string;
  title: string;
  intro: string;
  source: string;
  sections: DocSection[];
};

export type DocGroup = {
  title: string;
  docs: DocPage[];
};

export const docGroups: DocGroup[] = [
  {
    title: "Get started",
    docs: [
      {
        slug: "install",
        title: "Install",
        intro:
          "Atom-lite needs Node.js 22.19 or newer. Install it globally, run it once with npx, or verify an existing install.",
        source: "docs/install.md",
        sections: [
          {
            heading: "Install and verify",
            code: "npm install -g atom-lite\natom-lite --version\natom-lite --help\natom-lite \"say hello\"",
          },
          {
            heading: "Run without installing",
            code: 'npx atom-lite "fix the failing test"',
          },
          {
            heading: "Update",
            body: [
              "In the TUI, /update checks npm for a newer release and installs it with the package manager that owns the running install: npm, bun, pnpm, or yarn. /update --check only reports, and you restart Atom-lite after an update. Under npx it prints the npx atom-lite@latest command instead.",
              "When a newer release exists, the startup banner shows vX.Y.Z available · /update beside the logo. The automatic check runs at most once per day and is skipped for source checkouts.",
            ],
            code: "npm install -g atom-lite@latest",
          },
          {
            heading: "Default provider",
            body: [
              "The first run uses the Kilo AI Gateway at https://api.kilo.ai/api/gateway with the free kilo-auto/free model. No API key is required; anonymous use is rate-limited to 200 requests per hour per IP.",
            ],
            code: "atom-lite --provider ollama --model qwen2.5-coder:7b",
          },
          {
            heading: "Extensions",
            body: [
              "Install an extension with one command after installing Atom-lite. Installs default to user scope; add -l for a project declaration.",
            ],
            code: "atom-lite install ./my-extension\natom-lite install npm:@scope/name\natom-lite install owner/repo\natom-lite extension list",
          },
        ],
      },
      {
        slug: "quickstart",
        title: "Quick start",
        intro:
          "Open a repository, start a conversation, and let the agent call tools. Sessions are stored as resumable JSONL logs grouped by workspace.",
        source: "docs/quickstart.md",
        sections: [
          {
            heading: "Your first session",
            body: [
              "Run atom-lite in the current directory. Ask a question at the prompt and press Enter. The agent streams its answer, calls tools when needed, and returns to the prompt.",
            ],
            code: "atom-lite\natom-lite \"explain the auth module\"\natom-lite --json \"list failing tests\" > result.json\necho \"summarize this repo\" | atom-lite",
          },
          {
            heading: "Resume work",
            body: [
              "Sessions are append-only JSONL logs grouped by workspace. In the TUI, /sessions opens a searchable picker and /search <query> prints matching sessions with snippets.",
            ],
            code: "atom-lite --continue            # most recent session here\natom-lite --session SESSION_ID  # a specific session\natom-lite --list-sessions\natom-lite --search-sessions \"auth\"",
          },
          {
            heading: "First settings",
            body: [
              "User config lives at ~/.config/atom-lite/config.json. Project config lives at <workspace>/.atom-lite/config.json and cannot set secrets or safety fields.",
            ],
            code: '{\n  "runtime": { "mode": "plan" },\n  "ui": { "theme": "auto" }\n}',
          },
        ],
      },
      {
        slug: "cli",
        title: "CLI",
        intro:
          "Run atom-lite in a project to open the full-screen terminal interface, or pass a task for a one-shot run.",
        source: "docs/cli.md",
        sections: [
          {
            heading: "Usage",
            code: "atom-lite [task] [--provider NAME] [--model MODEL] [--continue] [--session ID]\n          [--list-sessions] [--search-sessions QUERY] [--no-tools] [--json]\n          [--mode json] [-p] [--no-session] [--thinking LEVEL]\n          [--tools NAMES] [--append-system-prompt FILE]\n          [--theme NAME] [--no-color] [-e SOURCE] [--serve [PORT]] [--no-browser] [--version] [--help]\natom-lite install <source> [flags]\natom-lite remove|uninstall <id|source>\natom-lite extension <install|link|new|remove|uninstall|list|update|enable|disable|doctor|test> [source|id] [flags]",
          },
          {
            heading: "Key flags",
            list: [
              "--provider NAME / --model MODEL — choose a profile or override the model for this run",
              "--continue / --session ID — resume the latest or a specific session",
              "--list-sessions / --search-sessions QUERY — print the session index or matches",
              "--no-tools — model-only chat; --json — one JSON object; --mode json — NDJSON event stream",
              "--no-session — ephemeral session with no log; --thinking LEVEL — minimal to max",
              "--tools NAMES — comma-separated allowlist; --append-system-prompt FILE — append a file",
              "--time-budget SECONDS — wall-clock budget; --theme auto|dark|light|ansi; --no-color",
              "-e / --extension SOURCE — load an extension for one run; repeatable",
              "--serve [PORT] / --share / --no-qr / --no-browser — browser UI on localhost or LAN",
              "--version / --help — print version or usage",
            ],
          },
          {
            heading: "Terminal interface",
            body: [
              "The prompt accepts plain tasks and slash commands. /help lists every command grouped by category; ctrl+p opens the fuzzy command palette. A random one-line tip appears beside the startup banner; set ui.startupTips: false to hide it.",
            ],
            list: [
              "Tab — toggle plan / yolo mode",
              "Shift+Tab — rewrite the current draft prompt in place (promptRewrite)",
              "ctrl+p — command palette; ctrl+o — expand or collapse tool output",
              "ctrl+g — focus or hide the subagent panel; ctrl+j — toggle the goal panel",
              "ctrl+t — toggle thinking; ctrl+b — jump to the transcript bottom",
              "ctrl+n — new session; ctrl+f — search sessions",
              "alt+d — delete the current line; twice quickly clears the prompt",
              "Escape — exit shell mode; twice quickly cancels a running turn",
              "! at the start of a line — shell mode; Escape exits",
            ],
          },
          {
            heading: "Modes",
            list: [
              "plan — built-in read-only tools, bash, and tools declaring readOnlyHint; write and edit stay blocked",
              "yolo — every tool; the default",
              "bash-only — orthogonal flag via /bash-only or runtime.bashOnly; only bash is offered and every other tool is refused",
            ],
          },
          {
            heading: "Extensions CLI",
            body: [
              "atom-lite extension dispatches before provider, session, and TUI setup, so it needs no provider config. atom-lite install is the short form of atom-lite extension install; remove and uninstall are short forms of extension remove. atom-lite extension test runs a fixture with a fake provider, fake TUI, and fake session with no network calls.",
            ],
            code: "atom-lite extension new my-extension --lang ts\natom-lite extension new my-extension --lang lua\natom-lite install ./my-extension\natom-lite extension test ./my-extension/test.ts",
          },
          {
            heading: "Non-interactive output",
            body: [
              "Without a TTY, approval requests are denied rather than hanging. --mode json writes NDJSON events (message_end, usage, tool_call, tool_result, result); combine it with --no-session for isolated child turns.",
            ],
            code: 'atom-lite --json "find unused exports" > result.json',
          },
        ],
      },
    ],
  },
  {
    title: "Use",
    docs: [
      {
        slug: "commands",
        title: "Commands",
        intro:
          "Type /help in the prompt to list every command grouped by category. ctrl+p opens the fuzzy command palette.",
        source: "docs/commands.md",
        sections: [
          {
            heading: "General and model",
            list: [
              "/help (alias /?) — grouped command list; /doctor — diagnostics",
              "/init [focus] — guided AGENTS.md setup; /review [target] — review changes, a commit, branch, or PR",
              "/update [--check] — update Atom-lite; /keybindings; /shortcuts; /exit (/quit, /q)",
              "/model [model] — fuzzy picker or direct switch; /provider [profile] — add or select a provider",
              "/variants [id] — select a model variant; /thinking and /effort are aliases",
            ],
          },
          {
            heading: "Agent and goals",
            list: [
              "/agents — list primary personas; /agent [name] — picker or switch",
              "/goal set, criteria, constraints, pause, resume, clear, complete, status",
            ],
            body: [
              "Bare /goal prints the statement, criteria, status, and constraints. The statement, criteria, and constraints are user-owned; the model can only read them and request completion with evidence.",
            ],
          },
          {
            heading: "Session and prompt",
            list: [
              "/sessions [all], /search <query>, /rename [title], /new (/clear), /cd <directory>",
              "/tree [entry-id] [--summarize|--no-summary], /fork, /clone",
              "/compact [focus], /diff [--stat] [path], /undo, /redo",
              "/export [path] [--format md|json] [--force] [--no-redact], /usage",
              "/steer <message> — inject a message into the active turn",
              "/btw <question> — ask a side question from session context (no tools, no history)",
            ],
          },
          {
            heading: "Tools",
            list: [
              "/tools — searchable picker over built-in, extension, and MCP tools",
              "/tools list [query], /tools off <name>, /tools on <name>, /tools toggle <name>, /tools reset",
              "/lsp [on|off|toggle|status] — enable or disable LSP tools in user config",
              "/subagents — focus the live subagent panel to inspect, open, and stop workers",
            ],
            body: [
              "Toggling a tool takes effect from the next turn. Disabled tools leave the model-visible set, including Code Mode scripts and tool_search, and a stale call returns TOOL_DISABLED_BY_USER.",
            ],
          },
          {
            heading: "Extensions, skills, and appearance",
            list: [
              "/skills — list discovered skills; /skill <name> [prompt] — load a skill",
              "/extensions [doctor [--json]] — load status or diagnostics; /reload — rescan extensions, skills, personas",
              "/trust allow|deny|reset — project trust; /mcp [reconnect [server]] — MCP picker",
              "/theme [auto|dark|light|ansi] — live-preview picker or direct theme",
            ],
          },
          {
            heading: "Safety and telemetry",
            list: [
              "/approval — show approval mode; /bash-only [on|off|toggle|status] — restrict the model to bash",
              "/telemetry — status, preview, on, off, reset-id, or delete-data confirm",
            ],
          },
          {
            heading: "Arguments and prompt templates",
            body: [
              "Commands parse the text after the name as one argument string; quotes are not required for multi-word values. Unknown names print usage and never fall through to the agent as a prompt. Skills are also invokable by bare name. Markdown files in <agent-dir>/prompts/*.md, .atom-lite/prompts/*.md, and .pi/prompts/*.md become slash commands that expand $@ and $ARGUMENTS.",
            ],
          },
        ],
      },
      {
        slug: "tools",
        title: "Tools",
        intro:
          "Atom-lite ships twelve built-in tools plus Code Mode execute and optional LSP tools. The model chooses which to call; the runtime validates arguments, applies permissions, and schedules execution.",
        source: "docs/tools.md",
        sections: [
          {
            heading: "The catalogue",
            list: [
              "read — inspect files, directories, images, and PDFs, with ranges",
              "write — create or replace a file; runs the configured formatter after the write",
              "edit — find-and-replace edit with exact, Unicode, and line-wise fallbacks; preserves line endings",
              "bash — run a shell command; tests, git, builds, and manual formatter runs go here",
              "grep — search file contents with ripgrep, with a JavaScript fallback",
              "glob — find files matching a glob pattern",
              "webfetch — fetch a URL and convert HTML to markdown",
              "websearch — search the web and return ranked results",
              "task — inspect, wait on, cancel, apply, discard, or list background jobs",
              "goal — read the session goal and request completion with evidence",
              "question — ask you to choose an option or type an answer mid-turn",
              "tool_search — search deferred and Code Mode tools with BM25 and load matches for the next call",
            ],
            body: [
              "Plus Code Mode's execute tool and, when lsp.enabled is on, lsp_diagnostics, lsp_definition, lsp_references, and lsp_symbols. goal stays advertised for the whole session and returns GOAL_NOT_SET when no goal exists; question is offered only where a prompt can be answered.",
            ],
          },
          {
            heading: "Reading large files",
            body: [
              "read returns a bounded page: at most 2000 lines or 50 KiB of content, whichever comes first. The header names the path, size, and returned line range, and each line carries its 1-based number. A truncated result ends with [Output truncated. Continue reading with offset: N]. Negative offsets read from the end of a file.",
              "Images and PDFs are detected from file bytes and capped at 20 MiB: a larger file returns MEDIA_TOO_LARGE, and an explicitly non-vision model returns UNSUPPORTED_MEDIA. read may also read the installed package's shipped docs/ and examples/ directories from any workspace.",
            ],
          },
          {
            heading: "Project instructions",
            body: [
              "AGENTS.md, CLAUDE.md, and MEMORY.md files beside a path you read become project instructions for the session. Configured sources under instructions can be relative paths or globs, absolute paths, or http(s) URLs. Changes appear in context as explicit added, changed, or removed messages before the next prompt; the session log freezes each update.",
            ],
          },
          {
            heading: "Background tasks and subagents",
            body: [
              "bash with background: true returns a task id and notifies the session when it finishes. task supports status, output, wait, cancel, list, start, apply, and discard.",
              "task start with kind: subagent delegates one bounded job to a persona whose mode is subagent. Params are prompt (required), agent, model, isolation (worktree, readonly, or shared), outputSchema, checks, and path. Mutating subagents run in a private git worktree by default; task apply lands the patch and task discard drops it. A shared worker edits the parent workspace directly, and a worktree request outside Git fails with ISOLATION_UNAVAILABLE.",
              "Subagents have an independent lifecycle: stopping the parent turn leaves them running until they finish or you stop them. They never resume after a restart, and a pending worktree is preserved. Watch every worker's live transcript and stop one or all from /subagents / ctrl+g in the terminal or the Subagents tab in the browser.",
            ],
          },
          {
            heading: "Scheduling and limits",
            body: [
              "A tool-call batch runs with at most runtime.maxParallelToolCalls (default 10) concurrent calls. Per-file read/write locks prevent conflicting edits. bash calls run together under a shared barrier by default; runtime.bashConcurrency: \"serial\" keeps bash as a global exclusive barrier. Each result is capped at runtime.maxToolOutputBytes (default 30000), and a bash call times out at runtime.maxBashTimeMs (default 120000); a foreground command still running at the deadline moves to the background instead of being killed.",
            ],
          },
          {
            heading: "Plan and bash-only modes",
            body: [
              "Plan mode allows built-in read-only tools, bash, and any tool declaring readOnlyHint, including MCP and extension tools. write and edit are blocked, and task start, cancel, apply, and discard are blocked. Yolo mode allows every tool and is the default.",
              "Bash-only mode is an orthogonal flag, not a third mode. While on, the model is offered only bash in every Code Mode surface, the catalog is suppressed, and every other tool call is refused at execution, including session tools and task. Toggle it with /bash-only or start in it with runtime.bashOnly.",
            ],
          },
          {
            heading: "The /tools command",
            body: [
              "/tools opens a searchable picker listing every tool the runtime knows about: built-in, extension, and MCP. Rows show [on], [off], or [locked] with the reason. Space toggles a row, changes apply from the next turn, and the model receives one line naming disabled tools. Toggles are session-only by default; add runtime.disabledTools to user config to persist them.",
            ],
            code: "/tools list\n/tools off websearch\n/tools on websearch\n/tools reset",
          },
          {
            heading: "Tool search",
            body: [
              "tool_search uses Okapi BM25 to find deferred and Code Mode tools and load matches for the next call. Set runtime.toolSearch.enabled to false to remove it.",
            ],
          },
        ],
      },
      {
        slug: "codemode",
        title: "Code Mode",
        intro:
          "execute runs JavaScript in a confined runtime to orchestrate multiple Atom Lite tools in one call. Tool results stay inside the runtime; only the final, relevant output is returned.",
        source: "docs/codemode.md",
        sections: [
          {
            heading: "When to use it",
            body: [
              "Use Code Mode for multi-step workflows, parallel calls, loops, and data processing. Use direct tool calls for simple single actions. A script earns its startup cost only when it replaces several model turns or keeps bulky intermediate output out of context — keep the final value small.",
            ],
            list: [
              "One read, search, edit, or shell command — direct",
              "Several reads feeding one answer, or filtering grep/glob results — execute",
              "Independent reads, searches, or fetches — execute with Promise.allSettled",
              "Loop over known targets or paginate an API — execute",
              "Next step depends on inspecting a result, or a destructive sequence — direct",
            ],
          },
          {
            heading: "Scripts",
            code: 'const r = await tools.read({ path: "a.txt" });\nreturn r.split("\\n")[1].trim().toUpperCase();',
          },
          {
            heading: "Parallel calls",
            code: 'const reads = await Promise.allSettled(\n  ["a.txt", "b.txt"].map((path) => tools.read({ path })),\n);\nreturn reads.map((r) => (r.status === "fulfilled" ? r.value : r.reason));',
          },
          {
            heading: "Surface modes",
            body: [
              "runtime.codeMode.mode selects the surface, and /codemode switches it in the TUI. Switching is one configuration value, so the surfaces can be compared on the same tasks.",
            ],
            list: [
              "direct (default) — direct and model-only tools are offered directly, plus execute; hidden tools are never offered, and deferred/codemode tools are declared only after tool_search loads them",
              "hybrid — execute, edit, write, bash, and the session tools stay direct, plus model-only tools and tool_search-loaded tools; every other script-callable tool is listed in the system prompt catalog",
              "execute — catalog-first: the model is offered execute, question, task, goal, model-only tools, and tool_search-loaded tools; every other script-callable tool is listed in the catalog",
            ],
          },
          {
            heading: "MCP and built-in tools",
            body: [
              "Built-in tools are exposed as tools.<name>(...). MCP tools appear as tools.mcp.<server>.<tool> (mcp__server__tool and mcp.server.tool resolve to the same nested path). MCP servers default to exposure: \"codemode\"; set exposure to direct, codemode, deferred, or hidden per server, or override per tool with toolExposure. Remote MCP servers get codemode=false appended by default so Atom-lite wraps raw tools in its own Code Mode instead of nesting two.",
              "The catalog lists TypeScript signatures grouped by namespace, budgeted to roughly 2000 tokens. Use search(\"query\") or tools.search({ query }) for an unlisted tool; script search and tool_search share the same BM25 ranker.",
            ],
          },
          {
            heading: "fetch versus webfetch",
            body: [
              "fetch(url, init?) makes a raw HTTP request and returns a streaming Response with text(), json(), bytes(), arrayBuffer(), and body. It follows redirects manually with URL validation, cross-origin header stripping, a 30-second cap, and a 20-redirect limit; file: URLs and URLs with credentials are refused. webfetch turns a page into readable text or markdown with extraction, freshness, and caching. Use fetch for requests and webfetch for readable pages.",
            ],
          },
          {
            heading: "Limits and job lifetime",
            body: [
              "Limits live under runtime.codeMode: enabled, timeoutMs, maxToolCalls (default 500), and maxOutputBytes. timeoutMs is a foreground wait, not a kill: a script that outlives it detaches as a codemode job and returns a task id while it keeps running. A per-call timeout overrides the wait, and background: true returns a task id immediately.",
              "A job runs until the script ends, is cancelled, or the process stops. A job running when the process stopped is reported as lost on the next start, is never replayed, and its captured output stays readable through task.",
            ],
          },
          {
            heading: "Plan mode and security",
            body: [
              "execute is admitted in plan mode, but every inner call is gated per tool: read-only tools and bash run, while a mutating call is refused and fails the script. The confined runtime has no timers, no imports, and no filesystem access; network access is only through fetch and tools. Inner calls honour extension blocks, persona rules, and plan-mode gating.",
            ],
          },
        ],
      },
      {
        slug: "sessions",
        title: "Sessions",
        intro:
          "A session is an append-only JSONL event log under the user config directory. It records messages, tool calls, approvals, and state changes, and is resumable across restarts.",
        source: "docs/sessions.md",
        sections: [
          {
            heading: "Lifecycle",
            body: [
              "A new session stays in memory until its first message, so creating one and quitting leaves no file. The index derives a title from the first user message until /rename rename <title> overrides it. /cd records a session_directory_changed event, and resume restores the latest directory.",
            ],
            code: "atom-lite --continue\natom-lite --session SESSION_ID\natom-lite --list-sessions\natom-lite --search-sessions \"auth\"",
          },
          {
            heading: "Session tree",
            body: [
              "A session log is an append-only tree: every entry has a stable id and a parentId, and the active branch is the path from a root to the leaf. Sending a message after moving the leaf adds a child of that leaf; abandoned branches stay on disk and are reachable with /tree. Forked and cloned sessions are their own files, and subagent sessions carry role: subagent and a parentSession link but are omitted from the top-level list, search, and resume picker.",
            ],
            code: "/tree\n/fork\n/clone",
          },
          {
            heading: "Labels and branch summaries",
            body: [
              "Press shift+l in the /tree selector to label an entry; labels are append-only entries, participate in selector search, and survive fork or clone. When navigating away from a branch you can summarize it into a branch_summary entry at the navigation target, with optional custom instructions.",
            ],
          },
          {
            heading: "Fork and clone",
            body: [
              "/fork writes a new session containing history before a chosen user message; /clone copies the current active branch up to the leaf. Both switch to the new file, leave the source untouched, and flush pending writes first.",
            ],
          },
          {
            heading: "Ownership and recovery",
            body: [
              "A sibling <sessionId>.jsonl.lock records the owning process. The terminal and browser server both take this lock, so one session cannot be driven from two places at once. A lock left by a killed process is reclaimed automatically. Automatic checkpoints are not part of the product: use git for undo and /diff to review workspace changes.",
            ],
          },
          {
            heading: "Compaction",
            body: [
              "The context manager estimates tokens and summarizes older history before the budget is exceeded while the full transcript stays on disk. The summary is a memory checkpoint with fixed sections: Objective, Requirements, Decisions, Work State, Next Move, Relevant Files, and Important Context. A later compaction updates the existing checkpoint. Goal, criteria, active file paths, and a bounded recent tail are injected alongside it.",
              "The model window is resolved from catalog and provider metadata and stays fixed for the session. Context settings live under context: compactAtPercent (85 default), keepTokens (15000), reserveOutputTokens (4096), compactionStrategy (auto, summary, native), background, warming, repoMap, and compactionModel.",
            ],
          },
          {
            heading: "Provider context and cache warming",
            body: [
              "Each request re-sends the conversation, so Atom-lite trims older tool results in the provider-bound message list without touching the transcript: the first two results stay full, the next six keep the first 1200 characters, and older ones keep the first 300 plus an omission notice. Tool arguments, images, instructions, and the skill index follow the same stable-prefix rules so provider prompt caches survive.",
              "context.warming enables opt-in prompt-cache keep-alive (off by default), overridden per provider or model under cache.warming. The footer reports cumulative cache read/write tokens and the CH% cache-read share.",
            ],
          },
          {
            heading: "Retention",
            body: [
              "sessions.retentionDays deletes sessions older than the configured age; null keeps everything. Search covers every entry in the log including abandoned branches; the message count in the picker counts the active branch only.",
            ],
          },
        ],
      },
      {
        slug: "goals",
        title: "Goals",
        intro:
          "A goal is a durable anchor for long work: one statement, success criteria, a lifecycle status, and optional constraints. It survives compaction and session resume, and is cleared by /new.",
        source: "docs/goals.md",
        sections: [
          {
            heading: "Fields and ownership",
            list: [
              "Statement — user-owned; /goal set <statement>",
              "Criteria — user-owned; /goal criteria <list>, separated by lines or ;",
              "Constraints — user-owned; /goal constraints <text>",
              "Status — active, paused, or complete; /goal pause, resume, clear",
              "Review — runtime-owned: attempts, last verdict, and completion provenance",
            ],
            body: [
              "The model can read the goal through the goal tool but cannot rewrite the statement, criteria, or constraints.",
            ],
          },
          {
            heading: "Lifecycle",
            code: "/goal set Ship the login fix\n/goal criteria tests pass; docs updated\n/goal constraints no new dependencies\n/goal\n/goal pause\n/goal resume\n/goal complete --force \"CI green and README updated\"\n/goal status",
          },
          {
            heading: "Completion gate",
            body: [
              "Completion has two gates. First, a local check: every criterion must be named by explicit evidence when the model requests completion with the goal tool, otherwise the call returns GOAL_CRITERIA_UNMET with the unmet criteria named.",
              "Second, when the agent stops to finish a turn with an active goal, a hidden reviewer agent audits the workspace in a fresh session using read, grep, glob, web search and fetch, and guarded bash. It runs existing tests, typecheck, or build commands when present and blocks destructive or state-changing commands. Only a PROMISE-DONE verdict completes the goal; a NOT-YET verdict sends findings back. At most two review rounds run per episode, and an inconclusive verdict never passes.",
              "If the budget runs out, the answer is delivered with a \"Goal not verified\" warning and the goal stays active. /goal resume rearms the review, /goal complete accepts the work yourself, and /goal clear drops the goal.",
            ],
          },
          {
            heading: "Stop gate",
            body: [
              "Independent of goals, a final answer that comes right after a failed bash, write, or edit call is sent back to the model with the failure as evidence, at most twice per turn, so it can diagnose and verify before answering. A stop_gate_nudge event marks each round.",
            ],
          },
          {
            heading: "Interface",
            body: [
              "The goal panel opens beside the transcript whenever a goal exists, toggled with ctrl+j. It shows the statement, status, review state, criteria, and constraints. The browser shows the same state in its Goal tab, with mutators refused for read-only viewers and while a turn runs. After each compaction, one continuation instruction names the goal, criteria, and next action.",
            ],
          },
        ],
      },
      {
        slug: "safety",
        title: "Safety",
        intro:
          "Atom-lite keeps a small set of explicit boundaries. The model chooses tools; the runtime enforces these rules.",
        source: "docs/safety.md",
        sections: [
          {
            heading: "Workspace boundary",
            body: [
              "read, write, and edit resolve paths against the workspace and reject escapes. Shell commands are not constrained by this boundary, so bash runs as a global exclusive barrier by default. One read-only exception exists: read, grep, and glob may read the installed package's own docs/ and examples/ directories by absolute path; write and edit reject those paths.",
              "Outside-workspace file access and shell calls require approval in interactive mode. Non-interactive runs deny them rather than hanging.",
            ],
          },
          {
            heading: "Modes",
            list: [
              "plan — built-in read-only tools, bash, and any tool declaring readOnlyHint, including MCP and extension tools; write and edit stay blocked and bash keeps its approval gate",
              "yolo — every tool; the default; toggled with Tab or runtime.mode",
              "bash-only — orthogonal flag via /bash-only or runtime.bashOnly; only bash is offered and every other tool call is refused",
            ],
            body: [
              "Project config cannot change runtime.mode or enable bash-only mode.",
            ],
          },
          {
            heading: "Approvals",
            list: [
              "y — approve this call only",
              "n — deny this call",
              "t — trust this category for the rest of the session",
            ],
            body: [
              "The dialog shows the exact command, working directory, timeout, and sandbox status. Arrow keys plus Enter select a choice; Escape denies. The browser dialog has the same three choices, and a pending approval is denied if a web tab drops and nobody reconnects within the grace period.",
            ],
          },
          {
            heading: "Persona permissions and trust",
            body: [
              "A primary persona can declare per-tool rules with allow, ask, and deny; an exact pattern beats a glob. deny blocks the call, and ask routes it through the approval flow.",
              "User, global, and CLI extensions load normally. Project-local extensions and personas are discovered but disabled until the project is approved. The decision persists in extensions.trustedProjects or extensions.deniedProjects in user config; /trust allow|deny|reset changes it.",
            ],
          },
          {
            heading: "Secrets",
            body: [
              "Interactive provider setup stores API keys in ~/.config/atom-lite/credentials.json with 0600 permissions. Environment variables named by apiKeyEnv take precedence. Secrets are never written to project config, session files, or exported transcripts.",
            ],
          },
          {
            heading: "Local-first and telemetry",
            body: [
              "Atom-lite runs locally: no cloud account or remote control plane is needed. Usage telemetry is on by default and opt-out; it sends versions, platform, and allowlisted/bucketed usage counts only, never code, prompts, paths, model names, or provider names. See the Telemetry page for every field and how to turn it off. The optional browser surface binds 127.0.0.1; explicit --share mode binds on the LAN and prints a QR code.",
            ],
          },
        ],
      },
      {
        slug: "telemetry",
        title: "Telemetry",
        intro:
          "Usage telemetry is on by default and every part of it is opt-out. It never carries code, prompts, model output, file paths, workspace names, shell commands, model or provider names, API keys, hostnames, usernames, or IP addresses into the dataset.",
        source: "docs/telemetry.md",
        sections: [
          {
            heading: "What is sent",
            body: [
              "Each event is one JSON object with a fixed envelope: name, ts, installId (random UUID created locally on first run), sessionId (random UUID per process, never persisted), app.version, app.platform, app.arch, app.nodeMajor, and app.surface (cli, headless, or web).",
              "Durations and counts are buckets, never raw numbers. Tool and command names are allowlisted and everything else collapses to other. There is no free-text field anywhere in the schema.",
            ],
            list: [
              "install — once, when the install id is created",
              "heartbeat — at most once per install per UTC day",
              "session_start — resumed (boolean); session_end — durationBucket, endReason",
              "turn_end — outcome, durationBucket, errorClass, toolCallCountBucket",
              "tool_run — tool, outcome, durationBucket, via (direct, codemode, subagent)",
              "command_run — command, via (tui, web, palette)",
              "error — errorClass, source (turn, tool, provider, config, startup)",
            ],
          },
          {
            heading: "What is never sent",
            body: [
              "No prompt text, model output, file contents, file paths, workspace or repository names, working directory, shell commands, model names, provider names or base URLs, API keys, environment values, hostname, username, or IP address. The server rejects anything outside the allowlisted schema.",
            ],
          },
          {
            heading: "Controls",
            body: [
              "Precedence, highest first: DO_NOT_TRACK=1 (any other value ignored); ATOM_LITE_TELEMETRY=0 or 1 (any other value ignored); automated runs (CI, CONTINUOUS_INTEGRATION, NODE_ENV=test, NODE_TEST_CONTEXT, ATOM_LITE_EVAL=1) disable telemetry unless ATOM_LITE_TELEMETRY=1; telemetry.enabled in user config; built-in default on.",
              "Only user config controls telemetry. A project's .atom-lite/config.json cannot enable it or redirect the endpoint, so opening a repository can never start tracking or send your install id elsewhere.",
            ],
            list: [
              "/telemetry or /telemetry status — effective state, deciding source, endpoint host, install id present",
              "/telemetry preview — print the exact payload shape; sends nothing",
              "/telemetry off / on — persist the choice in user config; applies next start",
              "/telemetry reset-id — rotate the install id and drop queued events",
              "/telemetry delete-data confirm — erase this install's server data, then rotate the local id",
            ],
          },
          {
            heading: "Identity, retention, and self-hosting",
            body: [
              "The install id is a random UUID stored in telemetry-state.json in the user config directory; the pending queue is telemetry-events.jsonl in the user cache directory, capped at 500 events and 7 days. The install id is pseudonymous, not anonymous, and also acts as the delete credential for delete-data, so do not share it. The server stores only an HMAC-SHA256 hash of it.",
              "Raw events are kept 90 days, daily active rows 400 days, and install rows are pruned after 24 months idle. Set telemetry.endpoint in user config or ATOM_LITE_TELEMETRY_ENDPOINT to self-host (HTTPS required except loopback; POST /v1/events, POST /v1/delete, GET /v1/stats).",
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Customize",
    docs: [
      {
        slug: "config",
        title: "Config",
        intro:
          "Atom-lite is configured with JSON files and a small set of environment variables. Set only the options you need.",
        source: "docs/config.md",
        sections: [
          {
            heading: "Files",
            list: [
              "User — ${XDG_CONFIG_HOME:-~/.config}/atom-lite/config.json (created with defaults on first run)",
              "Project — <workspace>/.atom-lite/config.json (non-secret repository settings)",
              "Credentials — ${XDG_CONFIG_HOME:-~/.config}/atom-lite/credentials.json (0600, written by /provider)",
            ],
            body: [
              "Malformed JSON fails with Invalid JSON in config file: <path>. Unknown keys are rejected by the strict schema and validation errors name the offending path.",
            ],
          },
          {
            heading: "Precedence",
            body: [
              "Low to high: built-in defaults, user config, project config, environment variables, CLI and API overrides. Objects merge key by key. runtime.mode, runtime.bashOnly, token budgets, runtime.agent, runtime.disabledTools, the whole ui section, subagents, and shell are read only from user config or the environment, and project formatter settings apply only when the project is trusted.",
            ],
          },
          {
            heading: "Top-level keys",
            list: [
              "defaultProvider, providers, modelOverrides, modelVariants",
              "runtime, subagents, shell, formatter, promptRewrite",
              "context, instructions, web, usage, telemetry, sessions, ui, keybindings",
              "mcpServers, extensions, lsp",
            ],
            body: [
              "Runtime defaults include maxParallelToolCalls 10, maxToolOutputBytes 30000, maxBashTimeMs 120000, bashConcurrency parallel, mode yolo, and toolSearch.enabled true. promptRewrite defaults to the kilo profile and kilo-auto/free model for Shift+Tab rewrites. Context defaults include compactAtPercent 85, keepTokens 15000, reserveOutputTokens 4096, and compactionStrategy auto.",
            ],
          },
          {
            heading: "Code Mode and disabled tools",
            body: [
              "runtime.codeMode has enabled (true), mode (direct, hybrid, or execute), timeoutMs, maxToolCalls, and maxOutputBytes. runtime.disabledTools is an optional list of disabled tool names: absent means /tools toggles are session-only; present (including []) opts into persisting toggles to user config.",
            ],
            code: '{\n  "runtime": {\n    "codeMode": { "enabled": true, "mode": "hybrid" },\n    "disabledTools": []\n  }\n}',
          },
          {
            heading: "Subagents",
            body: [
              "The subagents section is user config only. It sets modelRoles (role name to provider/model), maxConcurrent (10), timeoutMs (600000), and isolation (worktree, readonly, or shared; default worktree). Project config cannot change delegation targets, isolation, concurrency, or timeouts.",
            ],
          },
          {
            heading: "MCP servers",
            body: [
              "mcpServers is user-owned only. Each entry is either a local stdio server with command, args, env, and cwd, or a remote Streamable HTTP server with url, headers, oauth, and protocol. exposure defaults to codemode (direct, codemode, deferred, or hidden); toolExposure overrides per tool. Tools appear as mcp__<server>__<tool>.",
            ],
            code: '{\n  "mcpServers": {\n    "docs": { "command": "node", "args": ["docs-server.js"] },\n    "hosted": { "url": "https://mcp.example.com/mcp", "oauth": false }\n  }\n}',
          },
          {
            heading: "Environment",
            list: [
              "ATOM_LITE_PROVIDER — default provider profile",
              "ATOM_LITE_MODEL — model override",
              "ATOM_LITE_MODE — plan or yolo",
              "ATOM_LITE_PACKAGE_DIR — package directory holding shipped docs",
              "ATOM_LITE_TELEMETRY / ATOM_LITE_TELEMETRY_ENDPOINT / DO_NOT_TRACK — telemetry controls",
              "NO_COLOR — force the no-colour theme; COLORFGBG — light/dark detection",
            ],
          },
        ],
      },
      {
        slug: "providers",
        title: "Providers",
        intro:
          "A provider profile names an endpoint, a model, and a credential source. The model is a choice, not a lock-in.",
        source: "docs/providers.md",
        sections: [
          {
            heading: "Adapters and presets",
            list: [
              "openai-compatible — LM Studio, llama.cpp, Kilo, FreeAI, Freepi, Token Harbor, Requesty, AIHubMix, Pollinations, OpenAI, Anthropic, OpenRouter, Groq, Mistral, xAI, Z.ai, Cloudflare Workers AI, SubQ",
              "ollama — native Ollama chat API",
              "gemini — official Gemini API",
            ],
            body: [
              "Twenty built-in presets cover these adapters. Every profile requires type and model; baseUrl defaults per adapter, and profiles can also set headers, options, think, keepAlive, cache, and contextWindow.",
            ],
          },
          {
            heading: "Default and setup",
            body: [
              "The built-in kilo profile points at https://api.kilo.ai/api/gateway with kilo-auto/free and needs no key; anonymous use is rate-limited. /provider lists built-in providers and opens a masked key field for hosted ones; /model opens a searchable picker over every configured provider's models. Selections persist to user config.",
              "Other built-in presets include FreeAI (FREEAI_API_KEY), Freepi (FREEPI_API_KEY), Token Harbor (TOKENHARBOR_API_KEY), SubQ, Z.ai, Cloudflare Workers AI, Requesty, AIHubMix, and Pollinations.",
            ],
            code: "atom-lite --provider ollama\natom-lite --model gemini-2.0-flash\n/provider openai\n/model openai/gpt-4o-mini",
          },
          {
            heading: "Credentials",
            body: [
              "Lookup order for a profile: the environment variable named by apiKeyEnv, the stored credential in credentials.json, then inline apiKey. Prefer apiKeyEnv or the credentials file over inline keys, and never put secrets in project config.",
            ],
          },
          {
            heading: "Model capabilities and context window",
            body: [
              "Atom-lite resolves capability per profile and model using the models.dev catalog (bundled offline snapshot plus a live refresh), then live provider /models metadata, then explicit overrides. The context window resolves from modelOverrides, the provider profile contextWindow, live provider metadata, the models.dev catalog, and a built-in table of known model families; when no source reports one the meter shows 0 rather than a fabricated number.",
              "The footer shows context occupancy as a percentage with an auto-compaction indicator, yellow above 70% and red above 90%, plus cumulative input, output, cache, and cost totals. The browser meter uses the same numbers.",
            ],
          },
          {
            heading: "Variants and prompt caching",
            body: [
              "Reasoning models publish the exact variants they accept. Use /variants [id] to select one; /thinking and /effort are aliases. A non-reasoning model has no variants and shows no misleading off control.",
              "Prompt-cache behavior is configured per provider or model under cache: markers, sessionHeader, sessionKey, ttl, and warming. OpenAI-compatible hosts get automatic cache controls where known; Gemini gets implicit caching and optional cachedContent; Ollama manages its own cache. The session affinity value is the root session id.",
            ],
          },
        ],
      },
      {
        slug: "agents",
        title: "Agent personas",
        intro:
          "Agent personas are reusable prompt and permission presets for the one Atom-lite agent loop. Primary personas drive the main session; subagent personas are selected by the task tool. A persona does not create a second agent, conversation, or tool registry.",
        source: "docs/agents.md",
        sections: [
          {
            heading: "Use",
            code: "/agents\n/agent reviewer",
            body: [
              "The active persona appears as agent:<name> in the status line. Switching rebuilds the system prompt on the next turn and leaves session messages intact. Set runtime.agent in user config to load one at startup; project config cannot select a persona.",
            ],
          },
          {
            heading: "Locations and precedence",
            body: [
              "Personas are Markdown files with YAML frontmatter. Later scopes override earlier ones by persona name: bundled <install>/agents/, global ~/.config/atom-lite/agents/, project migration <workspace>/.opencode/agents/, then project canonical <workspace>/.atom-lite/agents/. Only files with a valid mode frontmatter field (primary or subagent) become personas.",
            ],
            list: [
              "name — defaults to the file name without .md",
              "description — one-line summary shown by /agents",
              "mode — required: primary or subagent",
              "model — default model id or a subagents.modelRoles key",
              "temperature — sampling temperature for every model turn",
              "permission — per-tool allow, ask, or deny policy",
            ],
          },
          {
            heading: "Permissions",
            body: [
              "The permission map is keyed by tool name; each tool maps invocation patterns to allow, ask, or deny. Patterns support * and ?, an exact pattern beats any glob, and the most specific glob wins otherwise. A flat value such as edit: allow is shorthand for { \"*\": allow }. Tool arguments are matched against the meaningful value: bash uses command, web tools use url/query, and file tools use path.",
            ],
          },
          {
            heading: "Subagent personas",
            body: [
              "A persona with mode: subagent is a delegation target, not a session persona; the bundled worker persona exists so delegation works without configuration. A mutating subagent runs in an isolated git worktree by default, and a persona whose mutating tools are all denied runs read-only. task can set isolation explicitly. Model resolution is the task model, then the persona model, then the parent model, with subagents.modelRoles mapping role names to provider/model pairs.",
            ],
          },
          {
            heading: "Trust and prompt composition",
            body: [
              "Project-local and .opencode personas require the same project trust as local extensions. The persona body replaces the default role instructions while the base prompt's rules and tool-policy sections remain, followed by project instructions and the skill index.",
            ],
          },
        ],
      },
      {
        slug: "extensions",
        title: "Extensions",
        intro:
          "Atom-lite hosts Pi coding-agent extensions in-process, and loads Lua extensions through the same host. Load one for a single run or install it in a user or project directory.",
        source: "docs/extensions.md",
        sections: [
          {
            heading: "Install and run",
            body: [
              "atom-lite install copies or links an extension into a canonical directory and records a declaration in Atom-lite config. Installs default to user scope; add -l or --local for a project declaration under .atom-lite/extensions/. Pi settings files stay read-only inputs.",
            ],
            code: "atom-lite install ./my-extension\natom-lite install npm:@scope/name@1.2.3\natom-lite install owner/repo\natom-lite extension list\natom-lite remove my-extension\natom-lite -e ./my-extension/index.ts",
          },
          {
            heading: "Create and test",
            body: [
              "The scaffold is a working hello tool with a test fixture, not an empty file. Use --lang lua for the Lua form. Extension tests run with a fake provider, fake TUI, and fake session and make no network calls.",
            ],
            code: "atom-lite extension new my-extension --lang ts\natom-lite extension new my-extension --lang lua\natom-lite extension test ./my-extension/test.ts",
          },
          {
            heading: "Discovery and trust",
            body: [
              "Extensions are discovered from CLI -e/--extension paths, Atom-lite's user and project directories, Pi's discovery locations and settings.json/package.json pi.extensions manifests, and installed declarations. Project-local extensions require project trust before loading; interactive sessions prompt, non-interactive runs skip untrusted ones.",
            ],
          },
          {
            heading: "Pi compatibility",
            body: [
              "Atom-lite does not pin a Pi release. It loads extension modules through jiti and aliases Pi host specifiers to installed packages or bundled shims. The compatibility matrix is the source of truth: 23 supported methods, 9 reduced, 20 no-op, and 7 unsupported.",
            ],
            list: [
              "supported — registerTool, unregisterTool, setActiveTools, getActiveTools, getAllTools, registerCommand, unregisterCommand, on, off, getToolsExpanded, setToolsExpanded, select, confirm, input, getWorkspace, getSession, isProjectTrusted, unregisterProvider, wrapTool, provide, consume, span, metric",
              "reduced — appendEntry, getSessionEntries, getSessionManager, notify, registerProvider, exec, fetch, log, supports",
              "no-op — UI chrome methods such as setStatus, registerWidget, registerShortcut, setFooter, setHeader, setTitle, registerModel; accepted for compatibility but not consumed",
              "unsupported — reserved features with no implementation; guard them with pi.supports(name)",
            ],
          },
          {
            heading: "Shipped examples",
            body: [
              "examples/extensions/hello.ts registers a hello tool and /hello command with a fixture. examples/extensions/subagent/ is the Pi-compatible subagent extension: it registers a subagent tool and runs each task in a separate atom-lite process with --mode json, supporting single, parallel, and chain modes. Project-local agents require trust or explicit confirmation.",
            ],
            code: "atom-lite -e ./examples/extensions/hello.ts\natom-lite extension test ./examples/extensions/hello.ts\natom-lite -e ./examples/extensions/subagent/index.ts",
          },
          {
            heading: "Lua extensions",
            body: [
              "Atom-lite loads .lua entrypoints through the same extension host as JavaScript. Export a global activate function that receives pi, and a global test function that receives ctx to run it with the extension test harness. Discovery recognises .lua files, index.lua directory entrypoints, and manifest-declared .lua entries.",
              "Lua tables convert to JSON-like tool schemas and session values. Async ExtensionAPI methods such as exec, fetch, dialogs, and span return resolved values inside Lua callbacks. Trust, capability scopes, the durable store, services, observability, diagnostics, and reload semantics match JavaScript extensions. require cannot load host modules or npm packages, and a Lua callback that exceeds the handler timeout is contained as a timeout error.",
            ],
            code: 'activate = function(pi)\n  pi.registerTool({\n    name = "echo",\n    label = "Echo",\n    description = "Echo text",\n    parameters = {\n      type = "object",\n      properties = { text = { type = "string" } },\n    },\n    execute = function(id, args)\n      return args.text\n    end,\n  })\nend',
          },
          {
            heading: "Diagnostics",
            body: [
              "Use /extensions to list discovered extensions and /extensions doctor --json for per-extension load status, scopes, tool and command counts, and errors. Extensions run in-process with the host's permissions; load only sources you trust.",
            ],
          },
        ],
      },
      {
        slug: "web",
        title: "Web UI",
        intro:
          "The browser surface runs the same runtime, tools, sessions, and approvals as the terminal, with a workbench for files, terminals, diffs, goals, and subagents.",
        source: "docs/web.md",
        sections: [
          {
            heading: "Start and boundaries",
            code: "atom-lite --serve          # port 7317, or next free port\natom-lite --serve 8765",
            body: [
              "The command prints a localhost URL with a per-run token; treat it as a secret while the server runs. The server binds 127.0.0.1 only, rejects foreign Origin and Host headers, and the terminal and server take the same per-session lock. The first tab controls the session; later tabs are read-only viewers and can take over if the controller leaves.",
            ],
          },
          {
            heading: "Use",
            body: [
              "The model chip opens a searchable list of the models.dev catalog and every configured provider, showing context windows and reasoning support. The composer switches mode, attaches files, and becomes a Stop control during a turn; Shift+Tab or the bulb button rewrites the draft through the hidden promptRewrite model.",
              "The microphone button dictates into the composer with the browser's speech recognition; Atom-lite sends no audio, but Chromium-based browsers typically use a vendor cloud service, so dictate only where that is acceptable. The last message has an Edit button that rewinds that turn and re-sends the edited prompt, and /tools, /mcp, and /provider open overlays backed by the same shared state as the terminal.",
            ],
          },
          {
            heading: "Workbench",
            body: [
              "The right-hand dock opens with ctrl/cmd+shift+r and holds resizable tabs: file previews and edits through token-guarded endpoints, a Review tab of workspace diffs, Goal, Subagents, and real terminal tabs using the ghostty-web screen-buffer emulator (up to four shells, retained across reconnects). Tab layouts and sidebar width are remembered per workspace.",
            ],
          },
          {
            heading: "Subagents",
            body: [
              "The Subagents tab opens from the header count badge, /subagents, ctrl+g, or cmd+g. The roster lists running workers first and recently finished ones below (capped at eight), with status, persona, model, title, and elapsed time. Select a row to see that worker's live transcript: prompt, assistant text, thinking, tool calls, tool output, diffs, and final result. Stop the selected worker, stop any running row, or Stop all. Read-only viewers can inspect but cannot stop workers.",
            ],
          },
          {
            heading: "Phone access",
            body: [
              "Run atom-lite --serve --share. Share mode binds the web server on the LAN and prints a URL plus a QR code using the machine's private IPv4 address. Scan it with a phone on the same network. Use --no-qr when the terminal cannot draw the code. Share mode uses plain HTTP on the local network and relies on the token for access; do not use it on an untrusted network. Default --serve stays on 127.0.0.1.",
            ],
          },
          {
            heading: "Parity boundary",
            body: [
              "The browser is an observe-and-steer surface for session state, not a pixel-parity TUI. Goal, compaction status, approvals, questions, the context meter, and the selected variant are ported. Extension widgets, tool-specific TUI chrome, and the visualizer remain terminal-only.",
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Reference",
    docs: [
      {
        slug: "troubleshooting",
        title: "Troubleshooting",
        intro:
          "Common failures and their exact fixes, from unreachable providers to locked sessions and config errors.",
        source: "docs/troubleshooting.md",
        sections: [
          {
            heading: "Provider and model",
            body: [
              "Check the selected profile and endpoint with atom-lite --help and a direct --provider/--model run. Local servers need the correct baseUrl: Ollama uses http://127.0.0.1:11434 and OpenAI-compatible servers usually expose a /v1 path. Set contextWindow for local models without metadata; /model includes providers whose key is present in the environment.",
            ],
          },
          {
            heading: "Sessions and media",
            body: [
              "A locked session means another process owns it; the refusal names the holder, and locks left by killed processes are reclaimed. MEDIA_TOO_LARGE means the image or PDF exceeds the 20 MiB ingestion limit. UNSUPPORTED_MEDIA means the active model is marked as not accepting attachments: set supportsVision for the profile or switch to a vision-capable model.",
            ],
          },
          {
            heading: "Approvals and goals",
            body: [
              "In the terminal press y, n, or t, or use arrows and Enter; Escape denies. In the browser use the dialog buttons; if the tab dropped, reconnect, or the pending approval is denied after the grace period. Non-interactive runs always deny.",
              "/goal pause freezes new iterations after in-flight work finishes; run /goal resume to continue or /goal clear to remove the goal and the gate.",
            ],
          },
          {
            heading: "Transcript and links",
            body: [
              "The goal panel and transcript share the terminal width; ctrl+j hides the panel, ctrl+b jumps to the bottom, and /thinking toggles thinking blocks. If ctrl+j submits the prompt, set keybindings.toggleGoalPanel to another key.",
              "Clicking a markdown link opens the default browser when ui.mouse is true. If the terminal does not advertise OSC 8 hyperlinks, set PI_HYPERLINKS=1 (in tmux also enable allow-passthrough). Only http, https, and mailto links are opened.",
            ],
          },
          {
            heading: "Colours and config",
            body: [
              "NO_COLOR and --no-color force the no-colour theme. /theme auto follows the terminal colour-scheme report, then COLORFGBG. Atom-lite starts with invalid config: malformed JSON, invalid values, unknown keys, and bad provider profiles are warnings and the affected setting falls back to its default; /doctor lists current warnings. Project config cannot set mode, token budgets, agent, ui, mcpServers, or extensions.",
            ],
          },
          {
            heading: "MCP servers",
            body: [
              "Check the mcpServers entry in user config; project entries are ignored. Set disable to false or remove it, keep enabled true, then run /mcp reconnect <server>. In the TUI, press Space on the server in /mcp and watch the connection spinner.",
            ],
          },
          {
            heading: "Concurrency",
            body: [
              "Concurrent sessions can share a workspace; per-file locks serialize conflicting reads and writes. If a write is refused because the file changed, re-read it before retrying. Background jobs share subagents.maxConcurrent (10) slots; stop finished or stuck jobs to free one immediately.",
            ],
          },
        ],
      },
      {
        slug: "eval",
        title: "Evals",
        intro:
          "Atom-lite has two eval systems: in-repo harness evals run by the built-in runner, and Terminal-Bench run externally through Harbor.",
        source: "docs/eval.md",
        sections: [
          {
            heading: "Commands",
            code: "npm run eval:validate        # deterministic task solvability; CI gate\nnpm run eval:smoke           # deterministic fake provider; CI gate\nnpm run eval:subagents:smoke # deterministic subagent suite smoke; CI gate\nnpm run eval:subagents       # subagent suite at 3 trials; final verification\nnpm run eval:regression      # pinned provider/model gate at 3 trials; release gate\nnpm run eval:capability      # advisory capability suite, nightly in CI\nnpm run eval -- --task create-file\nnpm run eval -- --review     # failed trials from the latest run",
            body: [
              "Deterministic checks need no config, credential, or network. The regression suite gates releases, the subagent suite runs as final verification, and the capability suite is advisory and runs nightly.",
            ],
          },
          {
            heading: "Task format",
            body: [
              "A task is a directory under evals/tasks/ with prompt.txt plus either check.cjs or a manifest declaring graders. Each trial starts from a fresh copy of workspace/, strips .git and .atom-lite, runs the agent in yolo mode with the built-in tools, then removes the workspace. Only provider calls use the network.",
            ],
            code: "evals/tasks/<name>/\n├── prompt.txt       # first user turn given to the agent\n├── check.cjs        # legacy check; exit 0 passes\n├── workspace/       # optional clean fixture copied into each trial\n├── solution/        # reference solution overlay used by eval:validate\n└── manifest.json    # suite, graders, and optional runtime declarations",
          },
          {
            heading: "Suites and graders",
            list: [
              "regression — tasks expected to pass every time; the default baseline target",
              "capability — unsolved or unstable work, below 100%; reported separately",
              "subagent — delegation, isolation, configuration, timeouts, checks, and error paths; reported separately",
            ],
            body: [
              "Graders are deterministic checks declared in manifest.json: each returns a named PASS/FAIL with a reason, the task score is the fraction that pass, and the task passes only when every grader passes. Manifest fields include suite, graders, referenceSolution, requirePristineFailure, tags, conversation, initGit, and runtime options.",
            ],
          },
          {
            heading: "Metrics and artifacts",
            body: [
              "The report records pass@1 (mean per-task pass rate), pass^k (the fraction of tasks whose every trial passed), k, per-task rates, token/turn/wall-time distributions, and baseline diffs scoped to a suite. Each run writes artifacts under --out (default evals/out); --review prints failed trials from the latest run without re-running or loading a provider.",
            ],
            list: [
              "--provider NAME / --model NAME — override the adapter and model",
              "--tasks-dir PATH / --out PATH — input tasks and artifact output",
              "--task NAME / --suite NAME / --trials N / --jobs N — selection and parallelism",
              "--trial-timeout-ms N (300000) / --allow-fail / --baseline / --baseline-file PATH",
              "--system-prompt FILE / --prompt-name NAME — prompt A/B comparison",
            ],
          },
          {
            heading: "Limits",
            body: [
              "Baseline comparison refuses mismatched provider, model, or prompt hash (exit 2). Writing a baseline requires --baseline and is refused for filtered runs, fewer than three trials, partial suites, or a resolved provider/model other than the pinned subq/subq-savant-1.4.",
            ],
          },
        ],
      },
    ],
  },
];

export const docs: DocPage[] = docGroups.flatMap((group) => group.docs);

export function getDoc(slug: string) {
  return docs.find((doc) => doc.slug === slug);
}

export const repositoryDocsUrl =
  "https://github.com/beast-ofcourse/atom-lite/blob/master/";
