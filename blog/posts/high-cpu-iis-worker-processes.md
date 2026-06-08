High CPU consumption in IIS worker processes (`w3wp.exe`) can seriously degrade the performance of your web applications. This guide walks through the symptoms, the questions to ask during initial isolation, and exactly how to collect the right diagnostic data — without making the problem worse.

## Symptoms

When IIS worker processes consume high CPU, you may observe:

- Slow response times or timeouts in web applications.
- High memory usage accompanying the high CPU.
- Overall server performance degradation.

## Initial isolation

Troubleshooting high CPU comes down to two tasks: **issue identification** and **log collection and analysis**. Start by answering these questions:

1. **Is high CPU accompanied by high memory or slowness?** Observe memory consumption alongside CPU.
2. **What are the steps leading to the spike?** Does CPU rise with load?
3. **What is `w3wp.exe`'s CPU versus the total server CPU?** If overall CPU is high, the problem may be broader server performance, not one app.
4. **How does CPU change over time?** Brief spikes usually reflect normal code execution. If high CPU *sustains* for 5–10 seconds or more, you have a scenario worth investigating.
5. **How often does it occur and how high does it go?** Look for patterns — a scheduled task firing, or a specific time when load increases.

## Choosing your data: ETW trace vs. memory dumps

For .NET Core apps on IIS, the collection method depends on whether the app runs **in-process** or **out-of-process** (in-process is recommended).

| Method | Best for |
| ------ | -------- |
| **ETW trace** | Production scenarios with minimal performance impact; captures specific events and performance counters. |
| **Memory dumps** | In-depth analysis of objects, their values, and roots. |

> **Caution:** For CPU analysis, use *either* an ETW trace *or* memory dumps — **not both at once**, to avoid adding extra CPU load.

> **Caution:** Avoid collecting logs at very high CPU (≥ 95%) — the server may hang. Collect *before* CPU reaches that level.

## Goal of the capture

The aim is to observe the same non-waiting thread(s) over part of the problematic period when `w3wp.exe` CPU is highest. Therefore, when using dumps:

- Collect **multiple dumps** (3 is usually a good number).
- Take them of the **same process ID**.
- Space them **~10 seconds apart**.
- Capture while CPU is high and abnormal.

## Option A — ETW with PerfView

1. Download PerfView from the [releases page](https://github.com/microsoft/perfview/releases).
2. Run `PerfView.exe` as administrator.
3. During the issue: open the **Collect** menu and choose **Collect**.
4. Check **Zip**, **Merge**, and **Thread Time**.
5. Expand **Advanced Options** and select the **IIS** checkbox.
6. Start collection, then stop once the issue reproduces.

> Don't capture for too long — data is overwritten once the circular MB limit is reached.

## Option B — Memory dumps

Use **Procdump** or the **DebugDiag** collection tool. Procdump is preferred when installing software isn't possible.

> **Caution:** Don't use Task Manager to collect dumps. Specialized tools like DebugDiag and Procdump capture more detail and handle process bitness correctly.

### Procdump

1. Download `Procdump.exe` from [Sysinternals](https://docs.microsoft.com/en-us/sysinternals/downloads/procdump).
2. From an elevated command prompt, run:

   ```text
   procdump.exe -c <threshold> -s <seconds> -ma -n <count> <PID>
   ```

   - `-c` — CPU consumption threshold (e.g. `80`).
   - `-s` — consecutive seconds CPU must stay above the threshold (e.g. `10`).
   - `-ma` — full memory dump.
   - `-n` — number of dumps (usually `3`).
   - `<PID>` — the worker process ID (from Task Manager or **IIS Worker Processes**).

   Example:

   ```text
   procdump.exe -c 80 -s 10 -ma -n 3 1234
   ```

### DebugDiag

1. Install DebugDiag from the [Download Center](https://www.microsoft.com/en-us/download/details.aspx?id=103453).
2. Open **DebugDiag Collection**.
3. (Optional) Change the dump path via **Tools > Options And Settings > Manual Userdump Save Folder**.
4. Open the **Processes** tab and locate the `w3wp` process by its PID.
5. Right-click it and choose **Create Userdump Series**, then set the options.
6. Click **Save and close** to start generating dumps.

## Wrapping up

By following these steps you can isolate and collect the right data for high-CPU issues in IIS. If you're comfortable analyzing PerfView traces and dumps, you can draw the insights yourself — otherwise, opening a case with Microsoft IIS Support lets the team analyze the captures for you.

---

*Originally published on the [Microsoft IIS Support Blog](https://techcommunity.microsoft.com/blog/iis-support-blog/high-cpu-consumption-in-iis-worker-processes/4240813).*
