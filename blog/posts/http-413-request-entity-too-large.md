The **HTTP 413 — Request Entity Too Large** error appears when a client sends a request that exceeds the server's configured size limit. It's especially common with large file uploads or data-heavy requests. This guide covers why it happens in IIS and how to resolve it across IIS, ASP.NET, and WCF.

## What is the HTTP 413 error?

The HTTP 413 status code — *Request Entity Too Large* — means the server refuses to process a request because the payload exceeds its allowable limit. You'll typically see it when sending large files or extensive data.

## Why it occurs in IIS

IIS enforces several default limits to protect the server from being overwhelmed. Common causes:

- **Request filtering limits** — configured via `maxAllowedContentLength` in `web.config` or `applicationHost.config`.
- **Upload buffering** — controlled by `uploadReadAheadSize`.
- **ASP.NET settings** — managed by `maxRequestLength`.
- **WCF services** — both service and client configurations need adjustment for large messages.

## 1. Adjust `maxAllowedContentLength`

Increase the maximum request size IIS allows (request filtering):

```xml
<configuration>
  <system.webServer>
    <security>
      <requestFiltering>
        <!-- 50 MB; adjust as needed -->
        <requestLimits maxAllowedContentLength="52428800" />
      </requestFiltering>
    </security>
  </system.webServer>
</configuration>
```

## 2. Modify `uploadReadAheadSize`

Configure IIS to handle larger request bodies:

```xml
<configuration>
  <system.webServer>
    <!-- 10 MB; max is 2147483647 -->
    <serverRuntime uploadReadAheadSize="10485760" />
  </system.webServer>
</configuration>
```

## 3. Update `maxRequestLength` (ASP.NET)

For ASP.NET applications, raise the maximum request length:

```xml
<configuration>
  <system.web>
    <!-- 50 MB (value is in KB) -->
    <httpRuntime maxRequestLength="51200" />
  </system.web>
</configuration>
```

## 4. Configure WCF services

When a WCF service throws a 413 — especially when both service and client are hosted on IIS — several properties must be increased to handle large messages.

**Service configuration:**

```xml
<configuration>
  <system.serviceModel>
    <bindings>
      <basicHttpBinding>
        <binding name="LargeRequestBinding"
                 maxBufferSize="2147483647"
                 maxBufferPoolSize="2147483647"
                 maxReceivedMessageSize="2147483647">
          <readerQuotas maxStringContentLength="2147483647"
                        maxArrayLength="2147483647"
                        maxBytesPerRead="2147483647"
                        maxNameTableCharCount="2147483647" />
        </binding>
      </basicHttpBinding>
    </bindings>
    <services>
      <service name="YourServiceName">
        <endpoint address=""
                  binding="basicHttpBinding"
                  bindingConfiguration="LargeRequestBinding"
                  contract="IYourService" />
      </service>
    </services>
  </system.serviceModel>
</configuration>
```

**Client configuration:**

```xml
<configuration>
  <system.serviceModel>
    <bindings>
      <basicHttpBinding>
        <binding name="LargeRequestClientBinding"
                 maxBufferSize="2147483647"
                 maxBufferPoolSize="2147483647"
                 maxReceivedMessageSize="2147483647">
          <readerQuotas maxStringContentLength="2147483647"
                        maxArrayLength="2147483647"
                        maxBytesPerRead="2147483647"
                        maxNameTableCharCount="2147483647" />
        </binding>
      </basicHttpBinding>
    </bindings>
    <client>
      <endpoint address="http://your-service-url"
                binding="basicHttpBinding"
                bindingConfiguration="LargeRequestClientBinding"
                contract="IYourService" />
    </client>
  </system.serviceModel>
</configuration>
```

**What these settings do:**

- `maxBufferSize` and `maxBufferPoolSize` control the buffers used to process messages.
- `maxReceivedMessageSize` sets the maximum size of messages that can be received.
- `readerQuotas` cap various aspects of the message to guard against attacks and keep the server stable.

## Additional considerations

If adjusting these values doesn't resolve the issue, capture a **memory dump on exception** along with **WCF traces** to pinpoint the cause, and double-check the configuration for correct service names.

> If you're working purely with an ASP.NET web application and need to upload files **larger than 2 GB**, consider using **WebDAV** instead of pushing the request-size limits.

## Conclusion

HTTP 413 is manageable by configuring IIS, ASP.NET, and WCF to accommodate larger requests. Understanding and tuning these settings lets your server handle large uploads and data-heavy requests reliably.

---

*Originally published on the [Microsoft IIS Support Blog](https://techcommunity.microsoft.com/blog/iis-support-blog/understanding-and-resolving-the-http-413-request-entity-too-large-in-iis/4227944).*
