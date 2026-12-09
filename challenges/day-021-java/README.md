# Java Selenium Thread-Safe SoftAssert

## 💡 Concept
Hard assertions stop execution immediately on the first mismatch. Wrapping `SoftAssert` in `ThreadLocal` allows parallel tests to collect all UI validation failures in a single run without thread interference.
