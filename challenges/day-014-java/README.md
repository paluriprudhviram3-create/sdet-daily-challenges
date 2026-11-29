# Java Selenium 4 Shadow DOM Piercing

## 💡 Concept
Modern frontend component libraries (Web Components, Lit, Salesforce LWC) encapsulate DOM trees inside Shadow Roots. Standard XPath cannot penetrate shadow boundaries, requiring Selenium 4's native `getShadowRoot()` SearchContext.
