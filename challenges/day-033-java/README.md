# Java Selenium SVG Element Locators

## 💡 Concept
Standard `//svg/path` XPath fails in HTML5 DOMs because SVG elements belong to a separate XML namespace. Wrapping tag names with `*[local-name()='svg']` reliably locates vector shapes and chart bars.
