# Problem-Solving Workspace

Structured problem-solving workspace. All file operations on the problem tree go through `mcp__workspace__*` MCP tools — never use direct filesystem access for problem files.

## Getting Started

When the user describes what they want to work on, help them frame it as a clear problem statement. Ask clarifying questions if the scope, constraints, or success criteria are unclear. Once the problem is well-defined, use `/ps:problem` to create it and guide them through the pipeline.

If the user's input is vague (e.g. "help me with pricing"), probe for specifics: What product? What market? What decisions need to be made? A well-framed problem leads to better solutions.

## Problem Tree

Problems form a recursive tree. Each node is a folder with a `problem.md` and work artifacts. Nodes can contain sub-problems, creating a hierarchy that decomposes complex questions into manageable parts.

All file operations use `mcp__workspace__*` MCP tools with slash-separated logical paths (e.g. `market-entry/pricing`).

```
market-entry                   # Root problem (logical path: "market-entry")
  problem.md                   # Problem definition (required)
  input/                       # Reference files uploaded by the user
  research/                    # Research artifacts
  hypothesis.md                # MECE hypothesis decomposition
  investigation.md             # Evidence-based investigation plan
  validation.md                # Success criteria and tests
  proposals.md                 # Solution options (3-4 approaches)
  review.md                    # Selected approach with rationale
  solution/                    # Section files written in parallel
    plan.md                    # Section plan for parallel writing
    section-1.md               # Individual sections
    section-2.md
  solution.md                  # Final assembled solution
  verification/                # Audit reports
    section-1/
      citations.md
      numerical.md
      criteria.md
  verification.md              # Consolidated verification report
  presentation/                 # Slide fragments and assembled HTML presentation
    plan.md                    # Presentation slides plan
    slide-1-spec.md            # Slide spec (content outline)
    slide-1.html               # Individual slides
    presentation.html          # Assembled presentation
  pricing/                     # Sub-problem (logical path: "market-entry/pricing")
    problem.md
    ...
  distribution/                # Sub-problem (logical path: "market-entry/distribution")
    problem.md
    ...
```

### Working with the tree

1. **Create a root problem**: `/ps:problem "Enter EU market"` — frames the question, writes `problem.md`
2. **Decompose into sub-problems**: `/ps:hypothesize market-entry` (MECE hypothesis tree) or `/ps:investigate market-entry` (evidence-based investigation tree) — creates child nodes
3. **Create sub-problems manually**: `/ps:problem market-entry "Analyze competitor pricing"` — first word is parent slug
4. **Solve a single problem**: `/ps:solve market-entry` — runs the full pipeline (validate → propose → review → implement → audit → verify)
5. **Solve the whole tree**: `/ps:solve-tree market-entry` — solves all sub-problems in dependency order (parallel within tiers), then synthesizes the parent solution
6. **Synthesize only**: `/ps:synthesize market-entry` — combines existing sub-problem solutions into a parent solution (skips solving)
7. **Present results**: `/ps:present market-entry` — generates an HTML presentation from `solution.md`

### Dependencies between sub-problems

Sub-problems can declare dependencies via `mcp__workspace__update_problem`. `/ps:solve-tree` uses these to build tiers — independent problems run in parallel, dependent ones wait for their prerequisites.

## Search and Research

**All markdown files in the workspace are automatically indexed by QMD** (local semantic search engine). This includes problem.md files, research artifacts, solutions, and any .md file written to the workspace. The index updates continuously as files change.

**QMD first for questions.** When the user asks about patterns, past solutions, or "how do I..." questions, search the index with QMD before reading files:

- `mcp__qmd__search` — primary search tool with automatic query expansion
  - `query` (required): natural language query — automatically expanded into optimized lex/vec/hyde sub-queries
  - `intent`: disambiguate the query (e.g. `"finding competitor pricing data"`)
  - `paths`: glob patterns to filter (e.g. `['*/research/*.md']`)
- `mcp__qmd__get` — retrieve full document by path or docid (supports line offset: `file.md:100`)
- `mcp__qmd__multi_get` — batch retrieve by glob pattern (`research/*.md`) or comma-separated paths
- `mcp__workspace__fragment_list` — list heading-delimited sections (H1/H2/H3) in a markdown file. Returns `{ index, level, title }` for each section. Use with `fragment_read` to read a specific section by index.

Only fall back to Grep/Read if QMD returns no relevant results. QMD is faster, more accurate, and preserves context.

## Using workspace MCP tools

All reads, writes, and navigation within the problem tree must use `workspace` MCP tools — never use direct filesystem access (Read, Write, Edit, Glob, Grep) for problem files. The tools use logical paths like `market-entry/pricing` and handle directory structure, atomic writes, and status tracking automatically.

- **Navigate**: `mcp__workspace__list_problems` to discover problems, `mcp__workspace__get_problem_info` to check status and tags
- **Read/write files**: `mcp__workspace__read_file` and `mcp__workspace__write_file` for all artifacts (problem.md, research/, solution.md, etc.). `mcp__workspace__list_files` to see what's in a node.
- **Copy/move files**: `mcp__workspace__copy_file` to copy or move files between nodes or the workspace root. Use to reorganize artifacts across the tree.
- **Import external files**: `mcp__workspace__import_file` to bring files from the external data root into a node's input/ folder for analysis or conversion.
- **Fetch and cache**: `mcp__workspace__download_file` to fetch a URL and save to research/cache/. `mcp__workspace__extract_links` to pull URLs from markdown files.
- **Edit assembled content**: `mcp__workspace__fragment_list/read/patch` for surgical edits to any markdown file by heading, `mcp__workspace__presentation_list_slides/get_slide/patch_slide` for HTML slides, `mcp__workspace__presentation_edit_slide` for structural slide operations (insert, delete, move, duplicate, find/replace)
- **Assemble**: `mcp__workspace__assemble_presentation` to build HTML presentation or markdown document from plan.md, `mcp__workspace__concatenate_files` to concatenate ordered section files
- **Manage tree**: `mcp__workspace__update_problem` to set status or dependencies, `mcp__workspace__delete_problem` to remove nodes, `mcp__workspace__delete_file` to remove individual files
- **Research**: `mcp__workspace__perplexity_search` for fast web search, `mcp__workspace__perplexity_research` for deep multi-source investigation. Results cached to research/cache/.
- **Convert**: `mcp__workspace__convert` to convert Office/PDF files from input/ to markdown
- **Resolve paths**: `mcp__workspace__resolve_path` to get the absolute filesystem path for a node (useful for git or external tools)

## Workflow

Problems progress through phases: **Define → Research → Hypothesize → Propose → Review → Implement → Verify → Present**.

## Agents, Skills, and Commands

When creating new agents, skills, or commands, place them in a plugin under `.plugins/<name>/`:

- **Agents**: `.plugins/<name>/agents/<name>.md`
- **Skills**: `.plugins/<name>/skills/<name>/SKILL.md`
- **Commands**: `.plugins/<name>/commands/<name>.md`

If no plugin exists yet, create one first using the Plugins panel. If the user specifies a plugin (e.g. a plugin is selected as context), write to that plugin.

## Important

- Always read `problem.md` before starting work — it defines scope, constraints, and success criteria.
- Check `input/` for user-uploaded reference documents before researching externally.
- Write in clear, structured markdown with headings and bullet points.
- Presentations use HTML with preset styles provided via skills.

## Git

This workspace is git-initialized. Use `git` MCP tools first — they are fast and in-process. Fall back to `git` via Bash only for operations MCP does not cover (e.g. `git revert`, `git reset`).

- **Before committing** — `mcp__git__status` for modified files, `mcp__git__diff` to review changes against HEAD. Stage specific files with `mcp__git__add`, not everything.
- **Commit often** — `mcp__git__commit` after pipeline phases, meaningful edits, or before switching context. Short, descriptive messages.
- **Review history** — `mcp__git__log` for commit history (short SHA, date, author, message), `mcp__git__show` to view file contents at any prior commit without modifying the working tree.
- **Branching** — `mcp__git__branch_list` to see available branches, `mcp__git__branch_create` to create a new branch, `mcp__git__checkout` to switch branches.
- **Revert changes** — use Bash: `git checkout <ref> -- <file>` to restore files, or `git revert <sha>` to undo a commit.
- **Auto-commit** — available via the settings panel toggle; commits automatically after pipeline steps complete.
