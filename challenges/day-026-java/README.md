# Java Selenium Multi-Environment ConfigReader

## 💡 Concept
Checking `System.getProperty()` before falling back to `.properties` files lets CI/CD pipelines dynamically switch base URLs, browsers, and headless flags via `mvn test -Dbrowser=firefox -Denv=staging`.
