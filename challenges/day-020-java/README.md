# Java Selenium TestNG RetryAnalyzer

## 💡 Concept
Instead of manually adding `retryAnalyzer = RetryAnalyzer.class` to hundreds of `@Test` annotations, combining `IRetryAnalyzer` with `IAnnotationTransformer` in `testng.xml` applies automatic retry protection globally.
