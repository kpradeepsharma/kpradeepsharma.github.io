It's a scenario familiar to many system administrators, DevOps engineers, and developers: users try to browse a site hosted on IIS and are met with **HTTP Error 503 — Service Unavailable**. Here's why it happens, the protection mechanism behind it, and how to track down the real cause.

## The symptom

Users attempting to reach the site receive an **HTTP Error 503 Service Unavailable** message. In most cases, this appears when the **application pool is in a stopped state**.

But why would an application pool stop when it should be running? Surprisingly, it's IIS itself that stops it — and there's a good reason.

## Rapid-Fail Protection

According to Microsoft documentation, the World Wide Web Publishing Service (W3SVC) takes **all applications in an application pool offline** if the number of worker-process crashes reaches the maximum defined by `RapidFailProtectionMaxCrashes` within the time window set by `RapidFailProtectionInterval`.

By default these settings are enabled, with a limit of **5 crashes within 5 minutes**. If you hit a 503 and find the application pool stopped, the first step is to check the **System event log**.

### Why IIS does this

If the Windows Process Activation Service (WAS) keeps spawning processes for an app pool and they keep crashing, it becomes costly to repeatedly create processes that immediately fail. To prevent that waste, IIS stops the pool and marks it **Stopped** until an administrator investigates. Once the underlying cause is fixed, the pool can be restarted manually.

## Troubleshooting

### Event logs

Reviewing the System event log in a typical case reveals **5 warnings followed by an error** from the Windows Process Activation Service (WAS). The error mentions *"due to a series of failures,"* which confirms Rapid-Fail Protection has kicked in.

A telling detail: each warning shows a **different process ID**, even with a single worker under the default configuration. That indicates the application is crashing every time it tries to perform an action.

### Application crashes from code

Once you've confirmed the app is crashing, review the **Application event log** for exceptions. These entries should contain a call stack that developers can analyze further.

### Crashes from IIS (missing modules)

But what if the process crashes due to something other than the code? Often, if IIS causes the crash, it's because **modules referenced in `applicationHost.config` are not available**. For example:

```text
The Module DLL C:\WINDOWS\System32\inetsrv\webdav.dll failed to load. The data is the error.
```

**How to fix:** check whether the system references a failed-to-load DLL in `C:\Windows\System32\inetsrv\config\applicationHost.config`. If so, identify the associated role/service and install it. In the example above, that's the **WebDAV Publishing** IIS module.

## Common "failed to load" DLLs and their modules

Depending on the server configuration, different DLLs may be missing — sometimes one after another. Some common ones:

| DLL | Install this IIS module |
| --- | ----------------------- |
| `iiswsock.dll` | Web Socket Protocol |
| `warmup.dll` | Application Initialization |
| `logcust.dll` | Custom Logging |
| `authcert.dll` | Client Certificate Mapping Authentication |
| `webdav.dll` | WebDAV Publishing |

> A 503 with a stopped app pool almost always means *something is crashing*. Rapid-Fail Protection is the symptom messenger, not the cause — work backward from the event logs to find what's actually failing.

---

*Originally published on the [Microsoft IIS Support Blog](https://techcommunity.microsoft.com/blog/iis-support-blog/understanding-and-resolving-the-http-error-503-service-unavailable-error-in-iis/4227938).*
