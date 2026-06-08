Sessions and cookies are two of the classic state-management techniques in ASP.NET. Normally the session ID lives in a cookie. But what happens when cookies are disabled? That's where **cookieless sessions** come in — a feature many developers have used without fully appreciating its trade-offs.

## Cookies vs. cookieless

Traditionally, the session ID is stored in a cookie that's validated on every request reaching the server. This keeps the URL tidy and the navigation easy to read.

With **cookieless sessions**, the session ID is embedded directly in the URL instead — enabling session tracking even when cookies are turned off.

## How cookieless sessions work

When cookieless mode is active, ASP.NET rewrites URLs to include the session ID. For example:

```text
http://stackoverflowwebapp.com/(S(klnc3sshuaf3ngm3ihnpch2v))/home.aspx
```

The session ID is sandwiched between the application name and the file path, wrapped in `(S(...))`. As long as the user follows the links the application generates, the session state is maintained.

## Enabling it

Set the `cookieless` attribute to `true` in the `sessionState` element of your `Web.config`:

```xml
<configuration>
  <system.web>
    <compilation targetFramework="4.7.2" />
    <httpRuntime targetFramework="4.7.2" />
    <sessionState mode="InProc"
                  cookieless="true"
                  regenerateExpiredSessionId="true"
                  timeout="30" />
  </system.web>
</configuration>
```

After enabling it, you'll see the session ID appear in the URL between the domain and the page, prefixed with `(S(...))`. If the session ID is tampered with, ASP.NET regenerates it.

The URL won't look familiar at first glance, but it does the job — the cookieless session is applied successfully.

## The trade-offs

It's easy to configure, but it comes with caveats — primarily around **security**:

- Because the session ID is part of the URL, it can be **shared inadvertently** when someone copies and shares a link.
- To reduce risk, use **SSL/TLS** to encrypt traffic between client and server.
- Set `regenerateExpiredSessionId` to `true` to avoid session reuse.

> Cookieless sessions are best reserved for **specific scenarios** — not as a default for every application. Weigh the convenience against the URL-exposure risk before adopting them.

For the full reference, see the [official documentation](https://learn.microsoft.com/en-us/dotnet/api/system.web.sessionstate.httpsessionstate.iscookieless?view=netframework-4.8.1).

---

*Originally published on the [Microsoft IIS Support Blog](https://techcommunity.microsoft.com/blog/iis-support-blog/cookie-less-session-in-asp-net/4235500).*
