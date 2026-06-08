Teams often accept that an application takes a moment to "warm up" after a new deployment — but few realize this is something you can largely eliminate. IIS's **Application Initialization** feature preloads your application so the very first user doesn't pay the startup cost. Here's how it works and how to configure it.

## The problem it solves

Web applications often suffer slow startup times — especially when resources are allocated dynamically or when an app isn't accessed frequently. The first request after a restart or deployment is the slowest because the application has to spin up from cold.

Microsoft introduced **Application Initialization** in IIS 8.0 to address exactly this, keeping applications ready to serve so users get a smoother, faster experience.

## What Application Initialization does

Application Initialization preloads applications **before** they receive any traffic. By proactively warming up the app, you avoid the delay that normally hits the first user after a restart or deployment — improving both performance and user satisfaction.

## Key properties

### PreloadEnabled

The `PreloadEnabled` setting is central to the feature. When set to `true`, IIS automatically starts the application and keeps it in a ready state even when there's no incoming traffic. This is especially useful for apps with heavy startup work — multiple service initializations or database connections.

### Warm-up requests

IIS lets administrators configure warm-up requests that simulate user access. Specific pages or endpoints are requested so all necessary components are loaded and initialized. These requests are customizable — you choose which URLs are hit during initialization.

### Custom initialization actions

Application Initialization supports custom actions during startup — preloading dependencies, running scripts, or executing other startup logic — so critical components are ready before users interact with the app.

## The benefits

- **Improved user experience** — users no longer wait for the app to start; responses are near-instant even right after a deployment.
- **Increased reliability** — serving requests only after the app is fully loaded reduces errors and delays from uninitialized components.
- **Better resource management** — applications stay ready without consuming excessive resources, striking a balance that keeps server performance optimal.

## Configuring it

You can configure Application Initialization through the IIS Manager UI or by editing `applicationHost.config` / the site's `web.config`:

1. **Enable the feature** — in IIS Manager, open the application's **Application Initialization** feature and set **Preload Enabled** to `True`.
2. **Configure warm-up URLs** — define the URLs to hit during the warm-up phase, chosen for the components that need initializing.
3. **Add custom initialization actions** — if your app needs extra startup logic, add custom actions by editing the configuration file or via IIS Manager.

> Making these changes in `applicationHost.config` (selectable from the dropdown) has a real advantage: with continuous deployment, if your `web.config` is overwritten on each release, settings placed in `applicationHost.config` remain unaffected.

To start the initialization process whenever the application pool starts, set the `preloadEnabled` attribute on the `<application>` element to `true`. For this to work, the **start mode** on the `<applicationPool>` element must be set to **AlwaysRunning**.

See the [Application Initialization reference](https://learn.microsoft.com/en-us/iis/configuration/system.webserver/applicationinitialization/#attributes) and [IIS 8.0 Application Initialization](https://learn.microsoft.com/en-us/iis/get-started/whats-new-in-iis-8/iis-80-application-initialization) for full details.

## Takeaway

Application Initialization is a powerful, low-effort way to improve the user experience by keeping applications ready to handle requests. Whether you run a high-traffic site or an internal line-of-business app, enabling it is a clear step toward better reliability and happier users.

---

*Originally published on the [Microsoft IIS Support Blog](https://techcommunity.microsoft.com/blog/iis-support-blog/application-initialization-in-iis/4232177).*
