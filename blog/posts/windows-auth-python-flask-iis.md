Deploying Python Flask applications on IIS is usually smooth — but occasionally a specific issue surfaces that needs careful troubleshooting. One such case: a Flask app fails to retrieve the **Windows Authentication user ID** when running under the **HttpPlatformHandler**, even though the same retrieval worked fine under WFastCGI.

## The problem

The application could obtain the authenticated user's details with **WFastCGI**, but not after moving to **HttpPlatformHandler**. The goal is to fetch the Windows Auth user details in that newer setup.

## A note on handlers

WFastCGI is **no longer maintained**, so moving to HttpPlatformHandler is the right direction. See [Configure Python web apps for IIS](https://learn.microsoft.com/en-us/visualstudio/python/configure-web-apps-for-iis-windows?view=vs-2022#configure-the-fastcgi-handler) for the migration path.

## The configuration fix

The key step is enabling the **`forwardWindowsAuthToken`** option in the HttpPlatformHandler configuration. This setting forwards the Windows Authentication token to the application so your code can access and process it.

With the token forwarded, IIS passes it to the app via the `x-iis-windowsauthtoken` request header.

## The code

Once the configuration forwards the token, update the Flask app to read that header, impersonate the user, and retrieve the username:

```python
from flask import Flask, request, render_template
import os
import win32api
import win32security


def create_app():
    app = Flask(__name__)

    @app.route("/")
    def hello_world():
        s_vars = request.environ
        user = os.environ.get('USERNAME')

        handle_str = request.headers['x-iis-windowsauthtoken']
        handle = int(handle_str, 16)
        win32security.ImpersonateLoggedOnUser(handle)
        user1 = win32api.GetUserName()
        win32api.CloseHandle(handle)
        return f"Hello World!: {user1}"

    return app
```

The important element is the **`x-iis-windowsauthtoken`** header, which holds the Windows Authentication token passed on by HttpPlatformHandler. The code uses `win32security` to impersonate the logged-on user and `win32api` to read the username — then closes the handle.

## Dependencies

Ensure the **`pywin32`** package is installed; it provides the Windows API functionality (`win32api`, `win32security`) the code relies on.

> Always close the impersonation handle with `CloseHandle` after you've read what you need, to avoid leaking handles.

## References

- [Configure Web Apps for IIS in Python](https://learn.microsoft.com/en-us/visualstudio/python/configure-web-apps-for-iis-windows?view=vs-2022)
- [HttpPlatformHandler Configuration Reference](https://learn.microsoft.com/en-us/iis/extensions/httpplatformhandler/httpplatformhandler-configuration-reference)

---

*Originally published on the [Microsoft IIS Support Blog](https://techcommunity.microsoft.com/blog/iis-support-blog/fetching-windows-auth-user-id-issue-in-python-flask-application-on-iis-with-http/4232183).*
