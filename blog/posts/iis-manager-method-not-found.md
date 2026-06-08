You open IIS Manager, click to browse your application pools, and instead of the list you get a cryptic **"Method not found"** error. It looks alarming, but the cause is a stale assembly — and the fix is straightforward.

## The issue

When opening IIS Manager and trying to browse the application pools, you get the following error:

```text
Method not found:
Microsoft.Web.Administration.StartMode
Microsoft.Web.Administration.ApplicationPool.get_StartMode()
```

## The cause

The server is loading an **older version** of `Microsoft.Web.Administration.dll` from the Global Assembly Cache (GAC):

```text
C:\Windows\assembly\GAC_MSIL\Microsoft.Web.Administration\7.0.0.0__31bf3856ad364e35
```

That older assembly doesn't contain the `get_StartMode()` method the IIS Manager UI expects — hence "method not found."

## The resolution

Replace the stale GAC copy with the current `Microsoft.Web.Administration.dll` from the IIS folder:

1. **Back up** the GAC folder first:

   ```text
   C:\Windows\assembly\GAC_MSIL\Microsoft.Web.Administration\7.0.0.0__31bf3856ad364e35
   ```

2. Copy the up-to-date DLL from:

   ```text
   C:\Windows\System32\inetsrv\Microsoft.Web.Administration.dll
   ```

   and paste it into the GAC folder from step 1.

3. You should now be able to browse the application pools in IIS Manager.

> Always take the backup in step 1 before overwriting anything in the GAC — that way you can roll back instantly if needed.

---

*Originally published on the [Microsoft IIS Support Blog](https://techcommunity.microsoft.com/blog/iis-support-blog/iis-manager-gui-not-working-method-not-found/3951299).*
