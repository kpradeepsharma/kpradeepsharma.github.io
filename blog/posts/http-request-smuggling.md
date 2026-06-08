Security scans flagging an **HTTP Request Smuggling** vulnerability on your IIS server can be alarming. The good news: on Windows, there's a built-in HTTP.sys filter you can enable to mitigate it. Here's what the vulnerability is and how to turn the protection on.

## The symptom

A security scan reports a **request smuggling** vulnerability on the IIS server, warning that a remote attacker could perform an HTTP request smuggling attack.

## Why it happens

The vulnerability exists because of the way HTTP proxies (front-end) and web servers (back-end) that **do not strictly adhere to RFC standards** handle sequences of HTTP requests arriving from multiple sources.

By sending a specially crafted request, a remote attacker can exploit the disagreement between front-end and back-end about where one request ends and the next begins. This can let them:

- Modify responses served to other users, or
- Retrieve information from another user's HTTP session.

## The resolution

Windows includes a request smuggling filter in the HTTP stack that you can enable through the registry.

1. Click **Start > Run**, type `Regedit`, and click **OK**.
2. Navigate to the following subkey:

   ```text
   HKEY_LOCAL_MACHINE\System\CurrentControlSet\Services\HTTP\Parameters
   ```

3. Create or set a **DWORD** value named `DisableRequestSmuggling`:

   | Value | Effect |
   | ----- | ------ |
   | `0`   | Filter disabled |
   | `1`   | Filter enabled |

4. Exit the Registry Editor.
5. **Restart the computer** for the change to take effect.

> Always back up the registry before editing it, and validate the change in a test environment before rolling it out to production.

Enabling this filter instructs the HTTP stack to reject the ambiguous request sequences that smuggling attacks rely on, closing the gap that the scanner detected.

---

*Originally published on the [Microsoft IIS Support Blog](https://techcommunity.microsoft.com/blog/iis-support-blog/http-request-smuggling-in-microsoft-iis-server/3951338).*
