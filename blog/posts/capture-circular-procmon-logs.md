Some of the hardest problems to troubleshoot are the ones that won't reproduce on demand. Process Monitor (ProcMon) is a fantastic tool for capturing real-time file system, registry, and process/thread activity — but left running, it can generate enormous logs. The fix is **circular overwrite logging**, which keeps only the most recent activity within a fixed size.

## What is ProcMon?

Process Monitor is an advanced monitoring tool for Windows that combines the capabilities of two legacy Sysinternals utilities, *Filemon* and *Regmon*, and adds a long list of enhancements: rich non-destructive filtering, detailed event properties (session IDs, usernames), reliable process information, full thread stacks with symbol support, and simultaneous logging to a file. It's a core utility for system troubleshooting.

When you need to run ProcMon over a long period — waiting for an intermittent issue to occur — circular overwrite lets you cap the log size while retaining the latest events.

## Step 1 — Download and run

- Download Process Monitor from [Microsoft Sysinternals](https://docs.microsoft.com/en-us/sysinternals/downloads/procmon).
- Extract and run `Procmon.exe` **as administrator**. There's no installation — it's a standalone executable.

## Step 2 — Configure filters (optional)

By default, ProcMon logs *all* system activity, which can be overwhelming. If you know the process or paths involved, add filters to cut the noise:

- Click **Filter** (or press `Ctrl + L`).
- Add rules to include or exclude processes, file paths, or registry keys.
- For example, to monitor only Notepad, create a filter where **Process Name is `notepad.exe`**.
- Apply and click **OK**.

> Skip this step if you're not yet sure which process is responsible — it's better to capture broadly than to filter out the evidence.

## Step 3 — Enable circular overwrite

This is the key step for long-running captures:

1. Go to **File > Backing Files**.
2. Choose **Use file named** and specify a path, e.g. `C:\Logs\procmon.pml`.

## Step 4 — Set the maximum log size

Circular logging lets you cap how much history is retained:

- Under **Options > History Depth**, define how many MB of log data ProcMon should keep before it starts overwriting.
- For example, set **500 MB** so ProcMon keeps only the last 500 MB of activity.

This keeps the log manageable and protects against filling the disk.

## Step 5 — Start capturing

- Press `Ctrl + E` (or click **Capture**) to begin logging.
- Press it again at any time to pause.

## Step 6 — Export for analysis

Once you've captured the issue:

- Go to **File > Save**.
- Choose an output format — native **PML**, CSV, or XML.
- Select **All Events** (recommended if you're unsure which events matter) or **Filtered Events**.
- Save to your preferred location.

## A crucial reminder

> Stop the capture **as soon as** the issue occurs. If the log size is too small relative to system activity, circular overwrite can discard the relevant events before you save them.

Circular ProcMon logging is especially valuable for issues that can't be reproduced on demand — just be deliberate about when you stop.

---

*Originally published on the [Microsoft IIS Support Blog](https://techcommunity.microsoft.com/blog/iis-support-blog/capture-circular-procmon-logs-for-an-intermittent-issue/4260033).*
