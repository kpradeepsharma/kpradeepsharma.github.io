Another finding that frequently shows up in security scans against IIS is **short name (8.3) enumeration**. It lets an attacker probe for files and directories that should be hidden. The fix is a single NTFS registry setting — here's the full picture.

## The symptom

Security scanning tools report that IIS is vulnerable to short-name enumeration. By crafting requests that contain the tilde (`~`) character, an attacker can detect the **8.3 short names** of files and directories on the server.

This matters because:

- An attacker can discover files or directories that are normally not visible, gaining clues about sensitive content.
- Because of the underlying filesystem calls the server makes to resolve these names, the technique can even be used to attempt a **denial of service** against the application.

## The cause

The NTFS registry value that controls 8.3 short-name creation was not disabled:

```text
HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\FileSystem\NtfsDisable8dot3NameCreation
```

When short-name creation is enabled, every file gets an 8.3-style alias that the enumeration technique can probe.

## The solution

1. Open the **Registry Editor**.
2. Navigate to:

   ```text
   HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\FileSystem
   ```

3. Right-click **`NtfsDisable8dot3NameCreation`** and choose **Modify**.
4. Set the **Value data** to `1`, then click **OK**.

## Understanding the values

The `NtfsDisable8dot3NameCreation` key supports more than just on/off — it accepts four values:

| Value | Behavior |
| ----- | -------- |
| `0` | Enables 8.3 name creation for **all** volumes |
| `1` | Disables 8.3 name creation for **all** volumes |
| `2` | Sets 8.3 name creation on a **per-volume** basis |
| `3` | Disables 8.3 name creation for all volumes **except the system volume** |

> This setting exists for compatibility with older applications that rely on the 8.3 naming convention. Disabling it improves both performance and security, but confirm that no legacy application on the server depends on short names before you change it.

Disabling existing short names already created on the volume may require additional steps (for example, stripping existing 8.3 names) — the registry change prevents *new* ones from being created.

---

*Originally published on the [Microsoft IIS Support Blog](https://techcommunity.microsoft.com/blog/iis-support-blog/iis-short-name-enumeration/3951320).*
