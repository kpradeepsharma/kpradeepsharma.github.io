If you administer servers that host ASP.NET applications, you may eventually notice a folder quietly ballooning in size — sometimes to **100 GB or more**. The culprit is the *Temporary ASP.NET Files* directory. Here's what it is, why it grows, and whether it's safe to clean up.

## The symptom

ASP.NET temporary files accumulate under the framework path, for example:

```text
C:\Windows\Microsoft.NET\Framework64\v4.0.30319\Temporary ASP.NET Files\
```

On servers hosting many sites — in one case **40+ websites on a single machine** — this directory can grow large enough to threaten free disk space.

## Why it happens

When you compile a web application, ASP.NET places the compiled output in the *Temporary ASP.NET Files* folder. This folder lives under the directory where the .NET Framework is installed. Every application gets its own subtree, so the more sites you host (and the more often they recompile), the larger the footprint becomes.

> This is normal behavior, not a leak. The files are a build/runtime cache, not application data.

## Is it safe to clean up?

Yes — with one important caveat.

- You **can** delete everything *inside* the `Temporary ASP.NET Files` folder.
- You **must not** delete the `Temporary ASP.NET Files` folder itself.

All of the contents are regenerated automatically the next time the application is compiled.

## What to expect after cleanup

Because the compiled cache is gone, the **first request** after cleanup will be slower while ASP.NET recompiles the application. Once recompilation finishes, response times return to normal and users won't notice any lasting impact.

## Practical guidance

- Clear the contents during a maintenance window so the one-time recompile hit lands off-peak.
- On servers with many sites, consider monitoring this path so you catch growth early rather than during a disk-space emergency.
- Treat the folder as a cache — never as something to back up or preserve.

---

*Originally published on the [Microsoft IIS Support Blog](https://techcommunity.microsoft.com/blog/iis-support-blog/asp-net-temp-file-accumulation-on-server/3951330).*
