# Java Selenium 4 HasAuthentication API

## 💡 Concept
Embedding `https://user:pass@site.com` in URLs is blocked by many modern browsers and fails on AJAX sub-requests. Selenium 4's `HasAuthentication` intercepts auth challenges natively via CDP.
