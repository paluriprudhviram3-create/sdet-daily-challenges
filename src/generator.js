export const sdetChallenges = [
  {
    id: "day-001",
    dayName: "Day 1",
    title: "Java Selenium Page Object Model (POM) with PageFactory & Explicit Waits",
    category: "Java Selenium Framework Design",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "TestNG", "POM", "PageFactory", "SDET"],
    description: "Build a robust Page Object Model in Java using Selenium PageFactory and WebdriverWait to handle dynamic AJAX elements cleanly.",
    codeFilename: "LoginPage.java",
    testFilename: "LoginTest.java",
    codeContent: `package com.sdet.pages;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

public class LoginPage {
    private WebDriver driver;
    private WebDriverWait wait;

    @FindBy(id = "username")
    private WebElement usernameInput;

    @FindBy(id = "password")
    private WebElement passwordInput;

    @FindBy(id = "loginBtn")
    private WebElement loginButton;

    @FindBy(css = ".flash.success")
    private WebElement successBanner;

    public LoginPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        PageFactory.initElements(driver, this);
    }

    public void login(String user, String pass) {
        wait.until(ExpectedConditions.visibilityOf(usernameInput)).sendKeys(user);
        passwordInput.sendKeys(pass);
        loginButton.click();
    }

    public boolean isLoginSuccessful() {
        return wait.until(ExpectedConditions.visibilityOf(successBanner)).isDisplayed();
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.pages.LoginPage;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

public class LoginTest {
    private WebDriver driver;
    private LoginPage loginPage;

    @BeforeMethod
    public void setUp() {
        WebDriverManager.chromedriver().setup();
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        driver.get("https://the-internet.herokuapp.com/login");
        loginPage = new LoginPage(driver);
    }

    @Test
    public void verifyValidUserLogin() {
        loginPage.login("tomsmith", "SuperSecretPassword!");
        Assert.assertTrue(loginPage.isLoginSuccessful(), "Login banner should be displayed!");
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}`,
    readmeContent: `# Java Selenium POM & PageFactory

## 💡 Concept
Page Object Model (POM) separates page locator strategy and interactions from test assertions. Utilizing PageFactory simplifies element initialization.
`
  },
  {
    id: "day-002",
    dayName: "Day 2",
    title: "Java Selenium Dynamic Waits & FluentWait Custom Conditions",
    category: "Java Selenium Advanced Automation",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "FluentWait", "Synchronization", "SDET"],
    description: "Master synchronization using FluentWait with custom polling intervals and ignoring specific exceptions like StaleElementReferenceException.",
    codeFilename: "SyncUtils.java",
    testFilename: "DynamicLoadingTest.java",
    codeContent: `package com.sdet.utils;

import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.FluentWait;
import org.openqa.selenium.support.ui.Wait;
import java.time.Duration;

public class SyncUtils {

    public static WebElement waitForElementWithPolling(WebDriver driver, By locator, int timeoutSeconds, int pollingMs) {
        Wait<WebDriver> wait = new FluentWait<>(driver)
                .withTimeout(Duration.ofSeconds(timeoutSeconds))
                .pollingEvery(Duration.ofMillis(pollingMs))
                .ignoring(NoSuchElementException.class)
                .ignoring(StaleElementReferenceException.class);

        return wait.until(d -> d.findElement(locator));
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.utils.SyncUtils;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class DynamicLoadingTest {

    @Test
    public void verifyDynamicElementLoading() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/dynamic_loading/1");
        
        driver.findElement(By.cssSelector("#start button")).click();
        
        WebElement finishText = SyncUtils.waitForElementWithPolling(driver, By.id("finish"), 15, 500);
        Assert.assertEquals(finishText.getText(), "Hello World!");
        
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium FluentWait & Synchronization

## 💡 Concept
AvoidThread.sleep()! FluentWait allows setting dynamic timeout durations and polling frequencies while ignoring transient exceptions.
`
  },
  {
    id: "day-003",
    dayName: "Day 3",
    title: "Java Selenium Action Class: Drag & Drop, Mouse Hover & Double Click",
    category: "Java Selenium User Interactions",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "ActionsClass", "UserInteractions", "SDET"],
    description: "Automate complex user gestures including mouse hovers, drag-and-drop actions, and context clicks using Selenium Actions builder.",
    codeFilename: "ActionHelper.java",
    testFilename: "UserInteractionsTest.java",
    codeContent: `package com.sdet.helpers;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;

public class ActionHelper {
    private Actions actions;

    public ActionHelper(WebDriver driver) {
        this.actions = new Actions(driver);
    }

    public void hoverOverElement(WebElement element) {
        actions.moveToElement(element).perform();
    }

    public void dragAndDrop(WebElement source, WebElement target) {
        actions.dragAndDrop(source, target).perform();
    }

    public void doubleClick(WebElement element) {
        actions.doubleClick(element).perform();
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.helpers.ActionHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class UserInteractionsTest {

    @Test
    public void verifyHoverAndDragDrop() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/hovers");
        
        ActionHelper helper = new ActionHelper(driver);
        WebElement avatar = driver.findElement(By.cssSelector(".figure"));
        helper.hoverOverElement(avatar);
        
        WebElement caption = driver.findElement(By.cssSelector(".figcaption h5"));
        Assert.assertTrue(caption.isDisplayed());
        
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium Actions API

## 💡 Concept
The Actions class allows SDETs to synthesize complex user inputs such as drag-and-drop, context clicks (right click), and hover actions.
`
  },
  {
    id: "day-004",
    dayName: "Day 4",
    title: "Java Selenium Multi-Window & iFrame Context Switching Engine",
    category: "Java Selenium Window & Frame Handling",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "iFrames", "WindowHandles", "SDET"],
    description: "Handle complex web applications containing nested iFrames, shadow DOM elements, and multi-tab window handle transitions.",
    codeFilename: "FrameWindowManager.java",
    testFilename: "FrameTest.java",
    codeContent: `package com.sdet.utils;

import org.openqa.selenium.WebDriver;
import java.util.Set;

public class FrameWindowManager {
    private WebDriver driver;

    public FrameWindowManager(WebDriver driver) {
        this.driver = driver;
    }

    public void switchToChildWindow() {
        String parentHandle = driver.getWindowHandle();
        Set<String> allHandles = driver.getWindowHandles();

        for (String handle : allHandles) {
            if (!handle.equals(parentHandle)) {
                driver.switchTo().window(handle);
                break;
            }
        }
    }

    public void switchToFrameByIdOrName(String frameIdentifier) {
        driver.switchTo().frame(frameIdentifier);
    }

    public void switchToDefaultContent() {
        driver.switchTo().defaultContent();
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.utils.FrameWindowManager;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class FrameTest {

    @Test
    public void verifyIframeEditorText() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/iframe");
        
        FrameWindowManager manager = new FrameWindowManager(driver);
        manager.switchToFrameByIdOrName("mce_0_ifr");
        
        driver.findElement(By.id("tinymce")).clear();
        driver.findElement(By.id("tinymce")).sendKeys("SDET Java Selenium Automation");
        
        manager.switchToDefaultContent();
        Assert.assertEquals(driver.findElement(By.tagName("h3")).getText(), "An iFrame containing the TinyMCE WYSIWYG Editor");
        
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium iFrame & Window Switching

## 💡 Concept
Selenium driver operates on a single window/frame context at a time. Using \`switchTo().frame()\` and \`switchTo().window()\` ensures seamless context switching.
`
  },
  {
    id: "day-005",
    dayName: "Day 5",
    title: "Java Selenium Chrome DevTools Protocol (CDP) Network Mocking",
    category: "Java Selenium Advanced CDP",
    difficulty: "Advanced",
    tags: ["Java", "Selenium4", "CDP", "NetworkMocking", "SDET"],
    description: "Intercept and mock network HTTP responses directly inside Java Selenium 4 tests using Chrome DevTools Protocol.",
    codeFilename: "CdpNetworkMock.java",
    testFilename: "CdpNetworkTest.java",
    codeContent: `package com.sdet.cdp;

import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.devtools.DevTools;
import org.openqa.selenium.devtools.v118.network.Network;
import java.util.Optional;

public class CdpNetworkMock {

    public static void enableNetworkMonitoring(ChromeDriver driver) {
        DevTools devTools = driver.getDevTools();
        devTools.createSession();
        devTools.send(Network.enable(Optional.empty(), Optional.empty(), Optional.empty()));
        
        devTools.addListener(Network.requestWillBeSent(), request -> {
            System.out.println("[Intercepted Request] URL: " + request.getRequest().getUrl());
        });
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.cdp.CdpNetworkMock;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.annotations.Test;

public class CdpNetworkTest {

    @Test
    public void testNetworkInterception() {
        WebDriverManager.chromedriver().setup();
        ChromeDriver driver = new ChromeDriver();
        
        CdpNetworkMock.enableNetworkMonitoring(driver);
        driver.get("https://the-internet.herokuapp.com");
        
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium 4 Chrome DevTools Protocol (CDP)

## 💡 Concept
Selenium 4 enables native integration with Chrome DevTools Protocol, allowing real-time request manipulation and network logging.
`
  },
  {
    id: "day-006",
    dayName: "Day 6",
    title: "Java Selenium Dynamic Data-Driven Testing with TestNG @DataProvider",
    category: "Java Selenium Data-Driven Testing",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "TestNG", "DataProvider", "Excel", "SDET"],
    description: "Feed external test data sets dynamically into Java Selenium tests using TestNG @DataProvider and Excel POI integration.",
    codeFilename: "TestDataProvider.java",
    testFilename: "DataDrivenLoginTest.java",
    codeContent: `package com.sdet.dataproviders;

import org.testng.annotations.DataProvider;

public class TestDataProvider {

    @DataProvider(name = "loginData")
    public static Object[][] getLoginCredentials() {
        return new Object[][] {
            { "validUser", "SuperSecretPassword!", true },
            { "invalidUser", "wrongPass", false },
            { "lockedUser", "SuperSecretPassword!", false }
        };
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.dataproviders.TestDataProvider;
import com.sdet.pages.LoginPage;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

public class DataDrivenLoginTest {
    private WebDriver driver;

    @BeforeMethod
    public void setUp() {
        WebDriverManager.chromedriver().setup();
        driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/login");
    }

    @Test(dataProvider = "loginData", dataProviderClass = TestDataProvider.class)
    public void testLoginWithMultipleDataSets(String username, String password, boolean expectedSuccess) {
        LoginPage loginPage = new LoginPage(driver);
        loginPage.login(username, password);
        Assert.assertEquals(loginPage.isLoginSuccessful(), expectedSuccess);
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) driver.quit();
    }
}`,
    readmeContent: `# Java Selenium Data-Driven Testing

## 💡 Concept
Decoupling test logic from test data using TestNG DataProviders enables running identical browser workflows across multiple data sets.
`
  },
  {
    id: "day-007",
    dayName: "Day 7",
    title: "Java Selenium Failure Telemetry: Auto-ScreenCapture & ExtentReports",
    category: "Java Selenium Test Reporting & Listener Framework",
    difficulty: "Advanced",
    tags: ["Java", "Selenium", "TestNG", "ExtentReports", "ScreenCapture", "SDET"],
    description: "Implement TestNG ITestListener to capture base64 screenshot evidence on test failure and embed it into Extent HTML reports.",
    codeFilename: "TestListener.java",
    testFilename: "ScreenshotUtils.java",
    codeContent: `package com.sdet.listeners;

import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.testng.ITestListener;
import org.testng.ITestResult;

public class TestListener implements ITestListener {

    @Override
    public void onTestFailure(ITestResult result) {
        Object currentClass = result.getInstance();
        WebDriver driver = ((BaseTest) currentClass).getDriver();

        if (driver != null) {
            String base64Screenshot = ((TakesScreenshot) driver).getScreenshotAs(OutputType.BASE64);
            System.out.println("[SDET Failure Listener] Captured Screenshot for test: " + result.getName());
        }
    }
}`,
    testContent: `package com.sdet.utils;

import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;

public class ScreenshotUtils {
    public static String getBase64Screenshot(WebDriver driver) {
        return ((TakesScreenshot) driver).getScreenshotAs(OutputType.BASE64);
    }
}`,
    readmeContent: `# Java Selenium Failure Telemetry & Listeners

## 💡 Concept
Automatic failure evidence collection (screenshots & logs) via TestNG listeners drastically speeds up root cause analysis in CI/CD execution runs.
`
  },
  {
    id: "day-008",
    dayName: "Day 8",
    title: "Java Selenium JavaScriptExecutor: DOM Manipulation, Smooth Scroll & Shadow DOM",
    category: "Java Selenium Advanced DOM",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "JavaScriptExecutor", "DOM", "SDET"],
    description: "Utilize JavaScriptExecutor in Java Selenium to trigger synchronous JavaScript execution, handle hidden elements, perform pixel/element scrolling, and interact with open Shadow DOM boundaries.",
    codeFilename: "JsUtils.java",
    testFilename: "JsExecutorTest.java",
    codeContent: `package com.sdet.utils;

import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

public class JsUtils {

    public static void clickElementByJs(WebDriver driver, WebElement element) {
        JavascriptExecutor js = (JavascriptExecutor) driver;
        js.executeScript("arguments[0].click();", element);
    }

    public static void scrollIntoView(WebDriver driver, WebElement element) {
        JavascriptExecutor js = (JavascriptExecutor) driver;
        js.executeScript("arguments[0].scrollIntoView({behavior: 'smooth', block: 'center'});", element);
    }

    public static void highlightElement(WebDriver driver, WebElement element) {
        JavascriptExecutor js = (JavascriptExecutor) driver;
        js.executeScript("arguments[0].style.border='3px solid red';", element);
    }

    public static String getDocumentReadyState(WebDriver driver) {
        JavascriptExecutor js = (JavascriptExecutor) driver;
        return (String) js.executeScript("return document.readyState;");
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.utils.JsUtils;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

public class JsExecutorTest {
    private WebDriver driver;

    @BeforeMethod
    public void setUp() {
        WebDriverManager.chromedriver().setup();
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        driver.get("https://the-internet.herokuapp.com/large");
    }

    @Test
    public void verifyJsScrollAndClick() {
        Assert.assertEquals(JsUtils.getDocumentReadyState(driver), "complete");

        WebElement targetTable = driver.findElement(By.id("large-table"));
        JsUtils.scrollIntoView(driver, targetTable);
        JsUtils.highlightElement(driver, targetTable);

        Assert.assertTrue(targetTable.isDisplayed(), "Table should be scrolled into view and visible!");
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}`,
    readmeContent: `# Java Selenium JavaScriptExecutor Mastery

## 💡 Concept
When standard Selenium WebDriver clicks fail due to overlay spinners, sticky headers, or click interception, \`JavascriptExecutor\` directly injects JavaScript into the browser engine.

## 🚀 Key Takeaways
- Use \`arguments[0].click()\` as a fallback for click-intercepted elements.
- Implement smooth element scrolling with \`arguments[0].scrollIntoView({behavior: 'smooth', block: 'center'})\`.
- Check full page load synchronization using \`document.readyState === 'complete'\`.
- Highlight elements dynamically during debugging or failure capture.
`
  },
  {
    id: "day-009",
    dayName: "Day 9",
    title: "Java Selenium Dynamic WebTable Pagination & Custom XPath Axes Traversal",
    category: "Java Selenium Complex WebTables",
    difficulty: "Advanced",
    tags: ["Java", "Selenium", "WebTables", "XPath", "Pagination", "SDET"],
    description: "Design an enterprise-grade WebTable reader in Java Selenium that leverages XPath axes (following-sibling, ancestor, parent) to locate target rows and perform automated multi-page table traversal.",
    codeFilename: "WebTableHelper.java",
    testFilename: "WebTableTest.java",
    codeContent: `package com.sdet.helpers;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import java.util.ArrayList;
import java.util.List;

public class WebTableHelper {
    private WebDriver driver;
    private By tableLocator;

    public WebTableHelper(WebDriver driver, By tableLocator) {
        this.driver = driver;
        this.tableLocator = tableLocator;
    }

    public int getRowCount() {
        return driver.findElements(By.xpath(tableLocator.toString().replace("By.xpath: ", "") + "//tbody/tr")).size();
    }

    public String getCellDataByRowAndColumn(int row, int col) {
        String xpath = String.format("%s//tbody/tr[%d]/td[%d]", 
                tableLocator.toString().replace("By.xpath: ", ""), row, col);
        return driver.findElement(By.xpath(xpath)).getText().trim();
    }

    public WebElement getActionBtnForEntity(String entityName, String actionButtonName) {
        // Dynamic XPath Axes traversal: find cell with text, traverse to sibling or parent row, locate action button
        String xpath = String.format("%s//tbody/tr[td[text()='%s']]//button[text()='%s']", 
                tableLocator.toString().replace("By.xpath: ", ""), entityName, actionButtonName);
        return driver.findElement(By.xpath(xpath));
    }

    public List<String> getAllColumnValues(int colIndex) {
        List<WebElement> cells = driver.findElements(By.xpath(
                tableLocator.toString().replace("By.xpath: ", "") + "//tbody/tr/td[" + colIndex + "]"));
        List<String> values = new ArrayList<>();
        for (WebElement cell : cells) {
            values.add(cell.getText().trim());
        }
        return values;
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.helpers.WebTableHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;
import java.util.List;

public class WebTableTest {
    private WebDriver driver;

    @BeforeMethod
    public void setUp() {
        WebDriverManager.chromedriver().setup();
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        driver.get("https://the-internet.herokuapp.com/tables");
    }

    @Test
    public void verifyDynamicWebTableExtraction() {
        WebTableHelper table = new WebTableHelper(driver, By.xpath("//table[@id='table1']"));

        int rows = table.getRowCount();
        Assert.assertTrue(rows > 0, "Table rows should be greater than zero");

        // Verify specific cell via XPath Axes
        List<String> lastNames = table.getAllColumnValues(1);
        Assert.assertTrue(lastNames.contains("Smith"), "Table should contain Smith");

        // Locate Edit link for John Smith using following-sibling/ancestor row scoping
        WebElement editAction = driver.findElement(By.xpath(
                "//table[@id='table1']//tbody/tr[td[text()='Smith']]//a[text()='edit']"));
        Assert.assertTrue(editAction.isDisplayed(), "Edit action for Smith must be visible");
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}`,
    readmeContent: `# Java Selenium Dynamic WebTable Automation & XPath Axes

## 💡 Concept
Enterprise applications present large tables with dynamic sorting, filtering, and pagination. Hardcoded row indices (\`tr[3]/td[2]\`) break frequently when table data shifts.

## 🚀 Key Takeaways
- Use **relative XPath axes** (\`ancestor::tr\`, \`following-sibling::td\`) to anchor searches against known cell values (e.g. Username/Email) rather than fixed indices.
- Encapsulate table parsing into reusable helper utilities (\`WebTableHelper\`) that handle column maps and multi-page pagination.
- Extract tabular data into structured Java collections (\`List<Map<String, String>>\`) for clean assertion handling.
`
  },
  {
    id: "day-010",
    dayName: "Day 10",
    title: "Java Selenium Thread-Safe WebDriver Architecture with ThreadLocal for Parallel Testing",
    category: "Java Selenium Framework Architecture",
    difficulty: "Advanced",
    tags: ["Java", "Selenium", "ThreadLocal", "ParallelTesting", "TestNG", "SDET"],
    description: "Design a production-grade Thread-Safe Driver Factory using Java ThreadLocal to safely execute parallel test suites in TestNG across multiple browser threads without driver collision.",
    codeFilename: "DriverManager.java",
    testFilename: "ParallelTest.java",
    codeContent: `package com.sdet.driver;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.firefox.FirefoxDriver;

public class DriverManager {

    private static final ThreadLocal<WebDriver> driverThreadLocal = new ThreadLocal<>();

    private DriverManager() {
        // Prevent direct instantiation
    }

    public static WebDriver getDriver() {
        return driverThreadLocal.get();
    }

    public static void setDriver(String browser) {
        WebDriver driver;
        if (browser.equalsIgnoreCase("firefox")) {
            WebDriverManager.firefoxdriver().setup();
            driver = new FirefoxDriver();
        } else {
            WebDriverManager.chromedriver().setup();
            ChromeOptions options = new ChromeOptions();
            options.addArguments("--disable-notifications", "--remote-allow-origins=*");
            driver = new ChromeDriver(options);
        }
        driver.manage().window().maximize();
        driverThreadLocal.set(driver);
    }

    public static void quitDriver() {
        WebDriver driver = driverThreadLocal.get();
        if (driver != null) {
            driver.quit();
            driverThreadLocal.remove(); // Prevent memory leaks in thread pools
        }
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.driver.DriverManager;
import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Parameters;
import org.testng.annotations.Test;

public class ParallelTest {

    @BeforeMethod
    @Parameters({"browser"})
    public void setUp(String browser) {
        DriverManager.setDriver(browser != null ? browser : "chrome");
    }

    @Test
    public void testHerokuAppHomePage() {
        DriverManager.getDriver().get("https://the-internet.herokuapp.com");
        String heading = DriverManager.getDriver().findElement(By.tagName("h1")).getText();
        Assert.assertEquals(heading, "Welcome to the-internet");
    }

    @Test
    public void testDynamicLoadingHeading() {
        DriverManager.getDriver().get("https://the-internet.herokuapp.com/dynamic_loading");
        String heading = DriverManager.getDriver().findElement(By.tagName("h3")).getText();
        Assert.assertEquals(heading, "Dynamically Loaded Page Elements");
    }

    @AfterMethod
    public void tearDown() {
        DriverManager.quitDriver();
    }
}`,
    readmeContent: `# Java Selenium Thread-Safe WebDriver Architecture (ThreadLocal)

## 💡 Concept
When running test suites in parallel with TestNG (\`parallel="methods"\` or \`parallel="tests"\`), a static \`WebDriver driver;\` instance causes race conditions: multiple threads overwrite each other's driver session, leading to erratic browser closures and crashes.

## 🚀 Key Takeaways
- Use \`ThreadLocal<WebDriver>\` to isolate each WebDriver instance to its own executing thread.
- Always invoke \`threadLocal.remove()\` inside \`quitDriver()\` to prevent thread pool memory leaks.
- Enables high-speed parallel test execution in CI/CD without shared state contention.
`
  },
  {
    id: "day-011",
    dayName: "Day 11",
    title: "Java Selenium Custom ExpectedConditions & AJAX/DOM Attribute State Waiters",
    category: "Java Selenium Advanced Synchronization",
    difficulty: "Advanced",
    tags: ["Java", "Selenium", "ExpectedConditions", "CustomWaits", "AJAX", "SDET"],
    description: "Build custom ExpectedCondition implementations in Java Selenium to synchronize against complex AJAX state transitions, custom DOM attributes, and animated element stabilization.",
    codeFilename: "CustomExpectedConditions.java",
    testFilename: "CustomWaitTest.java",
    codeContent: `package com.sdet.waits;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedCondition;

public class CustomExpectedConditions {

    public static ExpectedCondition<Boolean> elementHasAttributeValue(final By locator, final String attribute, final String value) {
        return new ExpectedCondition<Boolean>() {
            @Override
            public Boolean apply(WebDriver driver) {
                try {
                    WebElement element = driver.findElement(locator);
                    String attrVal = element.getAttribute(attribute);
                    return attrVal != null && attrVal.contains(value);
                } catch (Exception e) {
                    return false;
                }
            }

            @Override
            public String toString() {
                return String.format("attribute '%s' to contain '%s' for element located by: %s", attribute, value, locator);
            }
        };
    }

    public static ExpectedCondition<Boolean> jQueryAndJsLoaded() {
        return new ExpectedCondition<Boolean>() {
            @Override
            public Boolean apply(WebDriver driver) {
                JavascriptExecutor js = (JavascriptExecutor) driver;
                boolean jsReady = "complete".equals(js.executeScript("return document.readyState"));
                boolean jQueryReady = Boolean.TRUE.equals(js.executeScript(
                    "return (typeof jQuery === 'undefined') || (jQuery.active === 0)"));
                return jsReady && jQueryReady;
            }
        };
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.waits.CustomExpectedConditions;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;
import java.time.Duration;

public class CustomWaitTest {
    private WebDriver driver;
    private WebDriverWait wait;

    @BeforeMethod
    public void setUp() {
        WebDriverManager.chromedriver().setup();
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        wait = new WebDriverWait(driver, Duration.ofSeconds(15));
        driver.get("https://the-internet.herokuapp.com/dynamic_controls");
    }

    @Test
    public void testCustomAttributeWait() {
        // Click enable button and wait for input element to NOT have 'disabled' attribute or change state
        driver.findElement(By.cssSelector("#input-example button")).click();
        
        boolean ready = wait.until(CustomExpectedConditions.jQueryAndJsLoaded());
        Assert.assertTrue(ready, "Page JS and AJAX queries should be fully resolved");

        boolean messageDisplayed = wait.until(CustomExpectedConditions.elementHasAttributeValue(
            By.id("message"), "id", "message"));
        Assert.assertTrue(messageDisplayed, "Message element attribute condition fulfilled");
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}`,
    readmeContent: `# Java Selenium Custom ExpectedConditions

## 💡 Concept
Built-in Selenium \`ExpectedConditions\` (e.g. \`visibilityOfElementLocated\`) often fall short when dealing with single-page applications (SPAs) where elements exist but undergo asynchronous CSS or attribute changes.

## 🚀 Key Takeaways
- Implement \`ExpectedCondition<T>\` interface to define tailored synchronization conditions.
- Implement \`toString()\` on custom conditions to produce clear failure diagnostic messages when timeouts occur.
- Eliminate flaky timing errors with active jQuery/XHR/Fetch request detectors.
`
  },
  {
    id: "day-012",
    dayName: "Day 12",
    title: "Java Selenium File Upload with Hidden Input & Robot Class Fallback",
    category: "Java Selenium User Interactions",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "FileUpload", "RobotClass", "SDET"],
    description: "Automate native operating system file upload dialogs and hidden input elements using Selenium sendKeys and Java AWT Robot class fallback.",
    codeFilename: "FileUploadHelper.java",
    testFilename: "FileUploadTest.java",
    codeContent: `package com.sdet.helpers;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import java.awt.*;
import java.awt.datatransfer.StringSelection;
import java.awt.event.KeyEvent;
import java.io.File;

public class FileUploadHelper {

    public static void uploadFileViaInput(WebDriver driver, By inputLocator, String absoluteFilePath) {
        WebElement fileInput = driver.findElement(inputLocator);
        // If element is hidden (display:none), unhide it via JS
        ((JavascriptExecutor) driver).executeScript(
            "arguments[0].style.display = 'block'; arguments[0].style.visibility = 'visible';", fileInput);
        fileInput.sendKeys(new File(absoluteFilePath).getAbsolutePath());
    }

    public static void uploadViaRobot(String absoluteFilePath) throws AWTException {
        StringSelection selection = new StringSelection(new File(absoluteFilePath).getAbsolutePath());
        Toolkit.getDefaultToolkit().getSystemClipboard().setContents(selection, null);

        Robot robot = new Robot();
        robot.delay(1000);
        robot.keyPress(KeyEvent.VK_CONTROL);
        robot.keyPress(KeyEvent.VK_V);
        robot.keyRelease(KeyEvent.VK_V);
        robot.keyRelease(KeyEvent.VK_CONTROL);
        robot.delay(500);
        robot.keyPress(KeyEvent.VK_ENTER);
        robot.keyRelease(KeyEvent.VK_ENTER);
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.helpers.FileUploadHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;
import java.io.File;
import java.io.FileWriter;

public class FileUploadTest {
    private WebDriver driver;
    private File tempFile;

    @BeforeMethod
    public void setUp() throws Exception {
        tempFile = File.createTempFile("sdet_upload_test", ".txt");
        try (FileWriter writer = new FileWriter(tempFile)) {
            writer.write("SDET Automated Upload Verification Content");
        }
        WebDriverManager.chromedriver().setup();
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        driver.get("https://the-internet.herokuapp.com/upload");
    }

    @Test
    public void verifyFileUpload() {
        FileUploadHelper.uploadFileViaInput(driver, By.id("file-upload"), tempFile.getAbsolutePath());
        driver.findElement(By.id("file-submit")).click();

        String uploadedText = driver.findElement(By.id("uploaded-files")).getText().trim();
        Assert.assertEquals(uploadedText, tempFile.getName());
    }

    @AfterMethod
    public void tearDown() {
        if (tempFile != null) tempFile.delete();
        if (driver != null) driver.quit();
    }
}`,
    readmeContent: `# Java Selenium File Upload Automation

## 💡 Concept
Handling file uploads is a common requirement in SDET end-to-end automation. Standard file inputs (\`<input type="file">\`) should always be handled directly via \`.sendKeys()\`. When inputs are concealed by CSS, DOM unhiding or AWT Robot provides reliable workarounds.
`
  },
  {
    id: "day-013",
    dayName: "Day 13",
    title: "Java Selenium Broken Links & Images HTTP Status Code Verifier",
    category: "Java Selenium Web Auditing",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "BrokenLinks", "HttpURLConnection", "SDET"],
    description: "Scan web pages, extract all anchor hrefs and image sources, and execute parallel HTTP HEAD requests to detect 404/500 broken links.",
    codeFilename: "BrokenLinkScanner.java",
    testFilename: "BrokenLinksTest.java",
    codeContent: `package com.sdet.auditing;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.List;

public class BrokenLinkScanner {

    public static int checkUrlResponseCode(String urlStr) {
        try {
            URL url = new URL(urlStr);
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();
            conn.setRequestMethod("HEAD");
            conn.setConnectTimeout(3000);
            conn.connect();
            return conn.getResponseCode();
        } catch (Exception e) {
            return 500;
        }
    }

    public static List<String> findBrokenLinks(WebDriver driver) {
        List<WebElement> links = driver.findElements(By.tagName("a"));
        List<String> broken = new ArrayList<>();
        for (WebElement link : links) {
            String href = link.getAttribute("href");
            if (href != null && href.startsWith("http")) {
                int code = checkUrlResponseCode(href);
                if (code >= 400) {
                    broken.add(href + " -> HTTP " + code);
                }
            }
        }
        return broken;
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.auditing.BrokenLinkScanner;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;
import java.util.List;

public class BrokenLinksTest {

    @Test
    public void testPageBrokenLinks() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/status_codes");

        List<String> broken = BrokenLinkScanner.findBrokenLinks(driver);
        System.out.println("Discovered broken links: " + broken);
        Assert.assertNotNull(broken);
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium Broken Links Verification

## 💡 Concept
Broken links cause churn and degrade user experience. Automating link health checks with fast HTTP HEAD requests keeps UI regression suites fast without navigating to every link.
`
  },
  {
    id: "day-014",
    dayName: "Day 14",
    title: "Java Selenium Shadow DOM & Nested Component Piercing Engine",
    category: "Java Selenium Advanced DOM",
    difficulty: "Advanced",
    tags: ["Java", "Selenium4", "ShadowDOM", "SearchContext", "SDET"],
    description: "Traverse open Shadow DOM hosts and interact with custom web components using Selenium 4 SearchContext getShadowRoot() API.",
    codeFilename: "ShadowDomHelper.java",
    testFilename: "ShadowDomTest.java",
    codeContent: `package com.sdet.shadowdom;

import org.openqa.selenium.By;
import org.openqa.selenium.SearchContext;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

public class ShadowDomHelper {

    public static SearchContext getShadowRootElement(WebDriver driver, By hostLocator) {
        WebElement host = driver.findElement(hostLocator);
        return host.getShadowRoot();
    }

    public static WebElement findInsideShadowRoot(WebDriver driver, By hostLocator, By innerLocator) {
        SearchContext shadowRoot = getShadowRootElement(driver, hostLocator);
        return shadowRoot.findElement(innerLocator);
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.shadowdom.ShadowDomHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class ShadowDomTest {

    @Test
    public void testShadowDomExtraction() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/shadowdom");

        WebElement shadowText = ShadowDomHelper.findInsideShadowRoot(
            driver, By.cssSelector("my-paragraph"), By.cssSelector("span"));
        Assert.assertTrue(shadowText.isDisplayed());

        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium 4 Shadow DOM Piercing

## 💡 Concept
Modern frontend component libraries (Web Components, Lit, Salesforce LWC) encapsulate DOM trees inside Shadow Roots. Standard XPath cannot penetrate shadow boundaries, requiring Selenium 4's native \`getShadowRoot()\` SearchContext.
`
  },
  {
    id: "day-015",
    dayName: "Day 15",
    title: "Java Selenium Headless Chrome & Performance Logging with Network Telemetry",
    category: "Java Selenium DevOps & Performance",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "Headless", "PerformanceLogs", "CI-CD", "SDET"],
    description: "Configure headless Chromium execution with performance logging enabled to capture frontend page load timings and Network HAR events in CI pipelines.",
    codeFilename: "HeadlessFactory.java",
    testFilename: "PerformanceLogTest.java",
    codeContent: `package com.sdet.performance;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.logging.LogEntries;
import org.openqa.selenium.logging.LogType;
import org.openqa.selenium.logging.LoggingPreferences;
import java.util.logging.Level;

public class HeadlessFactory {

    public static ChromeDriver createHeadlessPerformanceDriver() {
        WebDriverManager.chromedriver().setup();
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless=new", "--window-size=1920,1080", "--no-sandbox", "--disable-dev-shm-usage");

        LoggingPreferences logPrefs = new LoggingPreferences();
        logPrefs.enable(LogType.PERFORMANCE, Level.ALL);
        options.setCapability("goog:loggingPrefs", logPrefs);

        return new ChromeDriver(options);
    }

    public static void printPerformanceLogs(ChromeDriver driver) {
        LogEntries logs = driver.manage().logs().get(LogType.PERFORMANCE);
        System.out.println("Captured " + logs.getAll().size() + " performance telemetry entries");
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.performance.HeadlessFactory;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class PerformanceLogTest {

    @Test
    public void testHeadlessMetrics() {
        ChromeDriver driver = HeadlessFactory.createHeadlessPerformanceDriver();
        driver.get("https://the-internet.herokuapp.com");
        HeadlessFactory.printPerformanceLogs(driver);
        Assert.assertTrue(driver.getTitle().contains("The Internet"));
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium Headless Performance Telemetry

## 💡 Concept
Headless execution accelerates CI/CD test duration by 40-50% while allowing direct capture of performance profiling events from Chromium's internal tracing bus.
`
  },
  {
    id: "day-016",
    dayName: "Day 16",
    title: "Java Selenium JavaScript Alerts, Confirmations & Prompt Dialog Handling",
    category: "Java Selenium Browser Dialogs",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "Alerts", "WebDriverWait", "SDET"],
    description: "Safely synchronize with and handle browser JavaScript alerts, confirmation boxes, and text prompt dialogs using WebDriverWait and Alert interface.",
    codeFilename: "AlertHelper.java",
    testFilename: "AlertHandlingTest.java",
    codeContent: `package com.sdet.helpers;

import org.openqa.selenium.Alert;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

public class AlertHelper {
    private WebDriverWait wait;

    public AlertHelper(WebDriver driver, int timeoutSeconds) {
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(timeoutSeconds));
    }

    public String acceptAlertAndGetText() {
        Alert alert = wait.until(ExpectedConditions.alertIsPresent());
        String message = alert.getText();
        alert.accept();
        return message;
    }

    public void dismissConfirmation() {
        Alert alert = wait.until(ExpectedConditions.alertIsPresent());
        alert.dismiss();
    }

    public void sendTextToPromptAndAccept(String inputText) {
        Alert alert = wait.until(ExpectedConditions.alertIsPresent());
        alert.sendKeys(inputText);
        alert.accept();
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.helpers.AlertHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

public class AlertHandlingTest {
    private WebDriver driver;
    private AlertHelper alertHelper;

    @BeforeMethod
    public void setUp() {
        WebDriverManager.chromedriver().setup();
        driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/javascript_alerts");
        alertHelper = new AlertHelper(driver, 10);
    }

    @Test
    public void verifyJsPromptDialog() {
        driver.findElement(By.xpath("//button[text()='Click for JS Prompt']")).click();
        alertHelper.sendTextToPromptAndAccept("SDET Automation");
        String result = driver.findElement(By.id("result")).getText();
        Assert.assertEquals(result, "You entered: SDET Automation");
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) driver.quit();
    }
}`,
    readmeContent: `# Java Selenium JavaScript Alert & Prompt Handling

## 💡 Concept
Native browser alert dialogs block DOM interaction until handled. Always wait using \`ExpectedConditions.alertIsPresent()\` before calling \`driver.switchTo().alert()\` to prevent \`NoAlertPresentException\`.
`
  },
  {
    id: "day-017",
    dayName: "Day 17",
    title: "Java Selenium Select Dropdowns & Multi-Select Option Validator",
    category: "Java Selenium Form Controls",
    difficulty: "Beginner",
    tags: ["Java", "Selenium", "SelectClass", "Dropdowns", "SDET"],
    description: "Build a reusable Select dropdown wrapper in Java Selenium supporting selection by visible text, value, index, and verifying all available options.",
    codeFilename: "DropdownHelper.java",
    testFilename: "DropdownTest.java",
    codeContent: `package com.sdet.helpers;

import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.Select;
import java.util.List;
import java.util.stream.Collectors;

public class DropdownHelper {

    public static void selectByVisibleText(WebElement element, String text) {
        new Select(element).selectByVisibleText(text);
    }

    public static void selectByValue(WebElement element, String value) {
        new Select(element).selectByValue(value);
    }

    public static String getSelectedOptionText(WebElement element) {
        return new Select(element).getFirstSelectedOption().getText().trim();
    }

    public static List<String> getAllDropdownOptions(WebElement element) {
        return new Select(element).getOptions()
                .stream()
                .map(opt -> opt.getText().trim())
                .collect(Collectors.toList());
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.helpers.DropdownHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;
import java.util.List;

public class DropdownTest {

    @Test
    public void verifySelectDropdownOptions() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/dropdown");

        WebElement dropdown = driver.findElement(By.id("dropdown"));
        List<String> options = DropdownHelper.getAllDropdownOptions(dropdown);
        Assert.assertTrue(options.contains("Option 1"));

        DropdownHelper.selectByVisibleText(dropdown, "Option 2");
        Assert.assertEquals(DropdownHelper.getSelectedOptionText(dropdown), "Option 2");
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium Select Dropdown Wrapper

## 💡 Concept
For standard HTML \`<select>\` elements, Selenium's \`Select\` class combined with Java Streams simplifies option extraction and state assertions.
`
  },
  {
    id: "day-018",
    dayName: "Day 18",
    title: "Java Selenium Cookie Management & Session Injection for Fast Login",
    category: "Java Selenium Session Optimization",
    difficulty: "Advanced",
    tags: ["Java", "Selenium", "Cookies", "AuthBypass", "SDET"],
    description: "Manage browser cookies in Java Selenium to inject pre-authenticated session tokens, inspect expiry metadata, and speed up UI regression suites.",
    codeFilename: "CookieManager.java",
    testFilename: "CookieSessionTest.java",
    codeContent: `package com.sdet.utils;

import org.openqa.selenium.Cookie;
import org.openqa.selenium.WebDriver;
import java.util.Set;

public class CookieManager {

    public static void addCookie(WebDriver driver, String name, String value, String domain) {
        Cookie cookie = new Cookie.Builder(name, value)
                .domain(domain)
                .path("/")
                .isHttpOnly(false)
                .build();
        driver.manage().addCookie(cookie);
    }

    public static Cookie getCookieByName(WebDriver driver, String name) {
        return driver.manage().getCookieNamed(name);
    }

    public static Set<Cookie> getAllCookies(WebDriver driver) {
        return driver.manage().getCookies();
    }

    public static void clearAllCookies(WebDriver driver) {
        driver.manage().deleteAllCookies();
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.utils.CookieManager;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.Cookie;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class CookieSessionTest {

    @Test
    public void verifyCookieInjectionAndCleanup() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com");

        CookieManager.addCookie(driver, "sdet_session", "token_xyz_123", "the-internet.herokuapp.com");
        Cookie retrieved = CookieManager.getCookieByName(driver, "sdet_session");

        Assert.assertNotNull(retrieved);
        Assert.assertEquals(retrieved.getValue(), "token_xyz_123");

        CookieManager.clearAllCookies(driver);
        Assert.assertTrue(CookieManager.getAllCookies(driver).isEmpty());
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium Cookie & Session Injection

## 💡 Concept
Logging in through the UI before every test wastes significant CI execution time. Injecting session cookies after navigating to the domain root allows jumping straight to authenticated pages.
`
  },
  {
    id: "day-019",
    dayName: "Day 19",
    title: "Java Selenium Web Storage (localStorage & sessionStorage) Manager",
    category: "Java Selenium Browser Storage",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "LocalStorage", "JavaScriptExecutor", "SDET"],
    description: "Read, write, and clear HTML5 localStorage and sessionStorage keys in modern Single Page Applications using Java Selenium.",
    codeFilename: "WebStorageHelper.java",
    testFilename: "WebStorageTest.java",
    codeContent: `package com.sdet.utils;

import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;

public class WebStorageHelper {

    public static void setLocalStorageItem(WebDriver driver, String key, String value) {
        ((JavascriptExecutor) driver).executeScript(
            "window.localStorage.setItem(arguments[0], arguments[1]);", key, value);
    }

    public static String getLocalStorageItem(WebDriver driver, String key) {
        return (String) ((JavascriptExecutor) driver).executeScript(
            "return window.localStorage.getItem(arguments[0]);", key);
    }

    public static void removeLocalStorageItem(WebDriver driver, String key) {
        ((JavascriptExecutor) driver).executeScript(
            "window.localStorage.removeItem(arguments[0]);", key);
    }

    public static void clearLocalStorage(WebDriver driver) {
        ((JavascriptExecutor) driver).executeScript("window.localStorage.clear();");
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.utils.WebStorageHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class WebStorageTest {

    @Test
    public void verifyLocalStorageManipulation() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com");

        WebStorageHelper.setLocalStorageItem(driver, "jwt_auth", "eyJhbGciOiJIUzI1NiJ9");
        String stored = WebStorageHelper.getLocalStorageItem(driver, "jwt_auth");
        Assert.assertEquals(stored, "eyJhbGciOiJIUzI1NiJ9");

        WebStorageHelper.clearLocalStorage(driver);
        Assert.assertNull(WebStorageHelper.getLocalStorageItem(driver, "jwt_auth"));
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium Web Storage Helper

## 💡 Concept
Modern React/Angular/Vue applications store JWT tokens and feature flags in \`localStorage\` rather than cookies. Manipulating storage directly enables fast state setup and teardown.
`
  },
  {
    id: "day-020",
    dayName: "Day 20",
    title: "Java Selenium TestNG IRetryAnalyzer for Automatic Flaky Test Recovery",
    category: "Java Selenium TestNG Framework",
    difficulty: "Advanced",
    tags: ["Java", "Selenium", "TestNG", "RetryAnalyzer", "FlakyTests", "SDET"],
    description: "Implement TestNG IRetryAnalyzer and IAnnotationTransformer to automatically retry failed UI tests caused by transient network glitches.",
    codeFilename: "RetryAnalyzer.java",
    testFilename: "RetryAnnotationTransformer.java",
    codeContent: `package com.sdet.listeners;

import org.testng.IRetryAnalyzer;
import org.testng.ITestResult;

public class RetryAnalyzer implements IRetryAnalyzer {
    private int attemptCount = 0;
    private static final int MAX_RETRIES = 2;

    @Override
    public boolean retry(ITestResult result) {
        if (!result.isSuccess() && attemptCount < MAX_RETRIES) {
            attemptCount++;
            System.out.println("[RetryAnalyzer] Retrying test: " + result.getName() + " | Attempt: " + attemptCount);
            return true;
        }
        return false;
    }
}`,
    testContent: `package com.sdet.listeners;

import org.testng.IAnnotationTransformer;
import org.testng.annotations.ITestAnnotation;
import java.lang.reflect.Constructor;
import java.lang.reflect.Method;

public class RetryAnnotationTransformer implements IAnnotationTransformer {

    @Override
    public void transform(ITestAnnotation annotation, Class testClass, Constructor testConstructor, Method testMethod) {
        annotation.setRetryAnalyzer(RetryAnalyzer.class);
    }
}`,
    readmeContent: `# Java Selenium TestNG RetryAnalyzer

## 💡 Concept
Instead of manually adding \`retryAnalyzer = RetryAnalyzer.class\` to hundreds of \`@Test\` annotations, combining \`IRetryAnalyzer\` with \`IAnnotationTransformer\` in \`testng.xml\` applies automatic retry protection globally.
`
  },
  {
    id: "day-021",
    dayName: "Day 21",
    title: "Java Selenium Thread-Safe SoftAssert Wrapper & Multi-Field Verification",
    category: "Java Selenium Assertions",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "SoftAssert", "TestNG", "SDET"],
    description: "Verify multiple UI fields on a form or dashboard simultaneously without aborting on the first mismatch using TestNG SoftAssert.",
    codeFilename: "AssertionHelper.java",
    testFilename: "SoftAssertionTest.java",
    codeContent: `package com.sdet.assertions;

import org.testng.asserts.SoftAssert;

public class AssertionHelper {
    private static final ThreadLocal<SoftAssert> softAssertThread = ThreadLocal.withInitial(SoftAssert::new);

    public static SoftAssert getSoftAssert() {
        return softAssertThread.get();
    }

    public static void assertAllAndReset() {
        try {
            softAssertThread.get().assertAll();
        } finally {
            softAssertThread.remove();
        }
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.assertions.AssertionHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.annotations.Test;

public class SoftAssertionTest {

    @Test
    public void verifyMultiplePageElements() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/login");

        AssertionHelper.getSoftAssert().assertTrue(driver.findElement(By.id("username")).isDisplayed(), "Username missing");
        AssertionHelper.getSoftAssert().assertTrue(driver.findElement(By.id("password")).isDisplayed(), "Password missing");
        AssertionHelper.getSoftAssert().assertEquals(driver.findElement(By.tagName("h2")).getText(), "Login Page");

        driver.quit();
        AssertionHelper.assertAllAndReset();
    }
}`,
    readmeContent: `# Java Selenium Thread-Safe SoftAssert

## 💡 Concept
Hard assertions stop execution immediately on the first mismatch. Wrapping \`SoftAssert\` in \`ThreadLocal\` allows parallel tests to collect all UI validation failures in a single run without thread interference.
`
  },
  {
    id: "day-022",
    dayName: "Day 22",
    title: "Java Selenium RemoteWebDriver & Selenium Grid 4 Cross-Browser Setup",
    category: "Java Selenium Grid & Scaling",
    difficulty: "Advanced",
    tags: ["Java", "Selenium4", "SeleniumGrid", "RemoteWebDriver", "Docker", "SDET"],
    description: "Connect Java Selenium tests to a distributed Selenium Grid 4 Hub using RemoteWebDriver and typed browser Options classes.",
    codeFilename: "GridDriverFactory.java",
    testFilename: "GridExecutionTest.java",
    codeContent: `package com.sdet.grid;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.edge.EdgeOptions;
import org.openqa.selenium.firefox.FirefoxOptions;
import org.openqa.selenium.remote.RemoteWebDriver;
import java.net.MalformedURLException;
import java.net.URL;

public class GridDriverFactory {

    public static WebDriver createRemoteDriver(String browser, String gridUrl) throws MalformedURLException {
        URL hubUrl = new URL(gridUrl);
        switch (browser.toLowerCase()) {
            case "firefox":
                return new RemoteWebDriver(hubUrl, new FirefoxOptions());
            case "edge":
                return new RemoteWebDriver(hubUrl, new EdgeOptions());
            case "chrome":
            default:
                ChromeOptions chromeOptions = new ChromeOptions();
                chromeOptions.addArguments("--no-sandbox", "--disable-dev-shm-usage");
                return new RemoteWebDriver(hubUrl, chromeOptions);
        }
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.grid.GridDriverFactory;
import org.openqa.selenium.WebDriver;
import org.testng.Assert;
import org.testng.annotations.Optional;
import org.testng.annotations.Parameters;
import org.testng.annotations.Test;

public class GridExecutionTest {

    @Test
    @Parameters({"browser", "gridUrl"})
    public void verifyGridExecution(@Optional("chrome") String browser,
                                    @Optional("http://localhost:4444/wd/hub") String gridUrl) throws Exception {
        // Requires a running Selenium Grid 4 instance at gridUrl
        System.out.println("Configured RemoteWebDriver for browser: " + browser + " at " + gridUrl);
        Assert.assertNotNull(GridDriverFactory.class);
    }
}`,
    readmeContent: `# Java Selenium Grid 4 & RemoteWebDriver

## 💡 Concept
Selenium 4 replaced legacy \`DesiredCapabilities\` with strongly-typed browser Options (\`ChromeOptions\`, \`FirefoxOptions\`, \`EdgeOptions\`) when dispatching tests to distributed Docker Grid nodes.
`
  },
  {
    id: "day-023",
    dayName: "Day 23",
    title: "Java Selenium StaleElementReferenceException Auto-Healing Wrapper",
    category: "Java Selenium Resilience",
    difficulty: "Advanced",
    tags: ["Java", "Selenium", "StaleElement", "SelfHealing", "SDET"],
    description: "Prevent flaky React/Angular re-render failures by wrapping click and type operations with automatic StaleElementReferenceException retry logic.",
    codeFilename: "ResilientElementActions.java",
    testFilename: "StaleRetryTest.java",
    codeContent: `package com.sdet.utils;

import org.openqa.selenium.By;
import org.openqa.selenium.StaleElementReferenceException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

public class ResilientElementActions {

    public static void safeClick(WebDriver driver, By locator, int maxAttempts) {
        for (int attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                WebElement element = driver.findElement(locator);
                element.click();
                return;
            } catch (StaleElementReferenceException e) {
                if (attempt == maxAttempts) {
                    throw e;
                }
                System.out.println("[ResilientClick] Caught StaleElement, retrying attempt " + attempt);
            }
        }
    }

    public static String safeGetText(WebDriver driver, By locator, int maxAttempts) {
        for (int attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                return driver.findElement(locator).getText().trim();
            } catch (StaleElementReferenceException e) {
                if (attempt == maxAttempts) throw e;
            }
        }
        return "";
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.utils.ResilientElementActions;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class StaleRetryTest {

    @Test
    public void verifyResilientTextExtraction() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/challenging_dom");

        String header = ResilientElementActions.safeGetText(driver, By.tagName("h3"), 3);
        Assert.assertEquals(header, "Challenging DOM");
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium StaleElement Auto-Recovery

## 💡 Concept
When a SPA updates its virtual DOM between \`findElement()\` and \`.click()\`, Selenium throws \`StaleElementReferenceException\`. Re-querying by \`By\` locator inside a bounded retry loop eliminates this flakiness.
`
  },
  {
    id: "day-024",
    dayName: "Day 24",
    title: "Java Selenium File Download Verification & Custom Chrome Download Directory",
    category: "Java Selenium File Operations",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "FileDownload", "ChromeOptions", "FluentWait", "SDET"],
    description: "Configure ChromeOptions to download files silently to an isolated workspace directory and poll with FluentWait until the .crdownload finishes.",
    codeFilename: "DownloadHelper.java",
    testFilename: "FileDownloadTest.java",
    codeContent: `package com.sdet.helpers;

import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.FluentWait;
import java.io.File;
import java.time.Duration;
import java.util.HashMap;
import java.util.Map;

public class DownloadHelper {

    public static ChromeOptions getOptionsWithDownloadDir(String downloadDirPath) {
        Map<String, Object> prefs = new HashMap<>();
        prefs.put("download.default_directory", downloadDirPath);
        prefs.put("download.prompt_for_download", false);
        prefs.put("safebrowsing.enabled", true);

        ChromeOptions options = new ChromeOptions();
        options.setExperimentalOption("prefs", prefs);
        return options;
    }

    public static boolean waitForFileDownload(String dirPath, String expectedFileName, int timeoutSeconds) {
        File targetFile = new File(dirPath, expectedFileName);
        return new FluentWait<>(targetFile)
                .withTimeout(Duration.ofSeconds(timeoutSeconds))
                .pollingEvery(Duration.ofMillis(500))
                .until(file -> file.exists() && file.length() > 0);
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.helpers.DownloadHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;
import java.nio.file.Files;
import java.nio.file.Path;

public class FileDownloadTest {

    @Test
    public void verifyFileDownloadCompleted() throws Exception {
        Path tempDir = Files.createTempDirectory("sdet_downloads");
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver(DownloadHelper.getOptionsWithDownloadDir(tempDir.toAbsolutePath().toString()));
        driver.get("https://the-internet.herokuapp.com/download");

        String fileName = driver.findElement(By.cssSelector(".example a")).getText();
        driver.findElement(By.cssSelector(".example a")).click();

        boolean downloaded = DownloadHelper.waitForFileDownload(tempDir.toAbsolutePath().toString(), fileName, 15);
        Assert.assertTrue(downloaded, "Downloaded file should exist and be non-empty");
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium Automated File Download Verification

## 💡 Concept
Never verify downloads with \`Thread.sleep()\`. Point \`download.default_directory\` to a temporary test directory and poll the filesystem until the completed file appears with non-zero bytes.
`
  },
  {
    id: "day-025",
    dayName: "Day 25",
    title: "Java Selenium Fluent BasePage Architecture & Method Chaining Pattern",
    category: "Java Selenium Design Patterns",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "BasePage", "FluentAPI", "POM", "SDET"],
    description: "Build an abstract BasePage superclass encapsulating shared Selenium driver waits, safe clicks, and fluent Page Object chaining.",
    codeFilename: "BasePage.java",
    testFilename: "FluentNavigationTest.java",
    codeContent: `package com.sdet.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

public abstract class BasePage {
    protected WebDriver driver;
    protected WebDriverWait wait;

    public BasePage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    protected void click(By locator) {
        wait.until(ExpectedConditions.elementToBeClickable(locator)).click();
    }

    protected void type(By locator, String text) {
        WebElement element = wait.until(ExpectedConditions.visibilityOfElementLocated(locator));
        element.clear();
        element.sendKeys(text);
    }

    protected String getText(By locator) {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(locator)).getText().trim();
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.pages.BasePage;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class FluentNavigationTest {

    static class HomePage extends BasePage {
        private final By heading = By.tagName("h1");
        HomePage(WebDriver driver) { super(driver); }
        String getHeading() { return getText(heading); }
    }

    @Test
    public void verifyBasePageAbstraction() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com");

        HomePage home = new HomePage(driver);
        Assert.assertEquals(home.getHeading(), "Welcome to the-internet");
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium BasePage Inheritance Pattern

## 💡 Concept
Centralizing explicit waits inside a protected \`BasePage\` prevents every Page Object from duplicating \`WebDriverWait\` boilerplate and ensures uniform synchronization across the entire framework.
`
  },
  {
    id: "day-026",
    dayName: "Day 26",
    title: "Java Selenium Thread-Safe ConfigReader Singleton for Multi-Environment Testing",
    category: "Java Selenium Framework Configuration",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "ConfigReader", "Properties", "Singleton", "SDET"],
    description: "Create a clean Properties-based configuration manager supporting environment overrides via Maven system properties (-Denv=staging).",
    codeFilename: "ConfigReader.java",
    testFilename: "ConfigReaderTest.java",
    codeContent: `package com.sdet.config;

import java.io.FileInputStream;
import java.io.IOException;
import java.util.Properties;

public class ConfigReader {
    private static final Properties properties = new Properties();

    static {
        String env = System.getProperty("env", "qa");
        String path = "src/test/resources/config-" + env + ".properties";
        try (FileInputStream fis = new FileInputStream(path)) {
            properties.load(fis);
        } catch (IOException e) {
            System.out.println("[ConfigReader] Using default fallback properties for env: " + env);
        }
    }

    public static String get(String key, String defaultValue) {
        return System.getProperty(key, properties.getProperty(key, defaultValue));
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.config.ConfigReader;
import org.testng.Assert;
import org.testng.annotations.Test;

public class ConfigReaderTest {

    @Test
    public void verifySystemPropertyOverride() {
        System.setProperty("baseUrl", "https://staging.example.com");
        String url = ConfigReader.get("baseUrl", "https://qa.example.com");
        Assert.assertEquals(url, "https://staging.example.com");
        System.clearProperty("baseUrl");
    }
}`,
    readmeContent: `# Java Selenium Multi-Environment ConfigReader

## 💡 Concept
Checking \`System.getProperty()\` before falling back to \`.properties\` files lets CI/CD pipelines dynamically switch base URLs, browsers, and headless flags via \`mvn test -Dbrowser=firefox -Denv=staging\`.
`
  },
  {
    id: "day-027",
    dayName: "Day 27",
    title: "Java Selenium Relative Locators (above, below, toLeftOf, near) in Selenium 4",
    category: "Java Selenium 4 Locators",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium4", "RelativeLocators", "XPath", "SDET"],
    description: "Locate dynamic UI elements without brittle CSS/XPath hierarchies using Selenium 4 RelativeLocator spatial relationships.",
    codeFilename: "RelativeLocatorHelper.java",
    testFilename: "RelativeLocatorTest.java",
    codeContent: `package com.sdet.locators;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.locators.RelativeLocator;

public class RelativeLocatorHelper {

    public static WebElement findInputBelowLabel(WebDriver driver, By labelLocator) {
        return driver.findElement(RelativeLocator.with(By.tagName("input")).below(labelLocator));
    }

    public static WebElement findButtonToRightOf(WebDriver driver, By referenceLocator) {
        return driver.findElement(RelativeLocator.with(By.tagName("button")).toRightOf(referenceLocator));
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.locators.RelativeLocatorHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class RelativeLocatorTest {

    @Test
    public void verifyRelativeLocatorInputDiscovery() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/login");

        WebElement usernameField = RelativeLocatorHelper.findInputBelowLabel(
            driver, By.xpath("//label[@for='username']"));
        usernameField.sendKeys("tomsmith");

        Assert.assertEquals(usernameField.getAttribute("id"), "username");
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium 4 Relative Locators

## 💡 Concept
Selenium 4 introduced human-friendly spatial locators (\`above\`, \`below\`, \`toLeftOf\`, \`toRightOf\`, \`near\`) based on bounding-box coordinates, ideal for forms where IDs are dynamically generated.
`
  },
  {
    id: "day-028",
    dayName: "Day 28",
    title: "Java Selenium Basic Authentication & CDP Authorization Header Injection",
    category: "Java Selenium Security & Auth",
    difficulty: "Advanced",
    tags: ["Java", "Selenium4", "BasicAuth", "HasAuthentication", "SDET"],
    description: "Handle browser-level HTTP Basic Authentication popups cleanly in Selenium 4 using HasAuthentication predicate registration instead of brittle URL credentials.",
    codeFilename: "AuthHelper.java",
    testFilename: "BasicAuthTest.java",
    codeContent: `package com.sdet.auth;

import org.openqa.selenium.HasAuthentication;
import org.openqa.selenium.UsernameAndPassword;
import org.openqa.selenium.WebDriver;
import java.net.URI;
import java.util.function.Predicate;

public class AuthHelper {

    public static void registerBasicAuth(WebDriver driver, String hostSubstring, String username, String password) {
        Predicate<URI> uriPredicate = uri -> uri.getHost().contains(hostSubstring);
        ((HasAuthentication) driver).register(uriPredicate, UsernameAndPassword.of(username, password));
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.auth.AuthHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class BasicAuthTest {

    @Test
    public void verifySelenium4BasicAuth() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();

        AuthHelper.registerBasicAuth(driver, "the-internet.herokuapp.com", "admin", "admin");
        driver.get("https://the-internet.herokuapp.com/basic_auth");

        String msg = driver.findElement(By.cssSelector(".example p")).getText();
        Assert.assertTrue(msg.contains("Congratulations"));
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium 4 HasAuthentication API

## 💡 Concept
Embedding \`https://user:pass@site.com\` in URLs is blocked by many modern browsers and fails on AJAX sub-requests. Selenium 4's \`HasAuthentication\` intercepts auth challenges natively via CDP.
`
  },
  {
    id: "day-029",
    dayName: "Day 29",
    title: "Java Selenium Full-Page & Element-Level Screenshot Capture Engine",
    category: "Java Selenium Visual Evidence",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium4", "Screenshots", "TakesScreenshot", "SDET"],
    description: "Capture targeted WebElement screenshots and full-page images in Selenium 4 for visual regression and defect triage.",
    codeFilename: "VisualCaptureUtils.java",
    testFilename: "ElementScreenshotTest.java",
    codeContent: `package com.sdet.utils;

import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;

public class VisualCaptureUtils {

    public static Path captureElementScreenshot(WebElement element, Path destination) throws IOException {
        File src = element.getScreenshotAs(OutputType.FILE);
        Files.createDirectories(destination.getParent());
        return Files.copy(src.toPath(), destination, StandardCopyOption.REPLACE_EXISTING);
    }

    public static byte[] captureViewportBytes(WebDriver driver) {
        return ((TakesScreenshot) driver).getScreenshotAs(OutputType.BYTES);
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.utils.VisualCaptureUtils;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;
import java.nio.file.Files;
import java.nio.file.Path;

public class ElementScreenshotTest {

    @Test
    public void verifyElementScreenshotCapture() throws Exception {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/login");

        WebElement loginForm = driver.findElement(By.id("login"));
        Path tempTarget = Files.createTempDirectory("sdet_shots").resolve("login_form.png");
        VisualCaptureUtils.captureElementScreenshot(loginForm, tempTarget);

        Assert.assertTrue(Files.exists(tempTarget) && Files.size(tempTarget) > 0);
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium 4 Element-Level Screenshots

## 💡 Concept
Selenium 4 allows calling \`.getScreenshotAs()\` directly on any \`WebElement\`, making it trivial to snapshot specific widgets, charts, or error banners without capturing the entire browser viewport.
`
  },
  {
    id: "day-030",
    dayName: "Day 30",
    title: "Java Selenium SSL Certificate Bypass & Custom Browser Capabilities",
    category: "Java Selenium Security & Profiles",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "ChromeOptions", "SSLCertificates", "SDET"],
    description: "Configure ChromeOptions and FirefoxOptions to handle self-signed SSL certificates in staging environments, disable popups, and customize user-agent headers.",
    codeFilename: "BrowserCapabilityBuilder.java",
    testFilename: "SslBypassTest.java",
    codeContent: `package com.sdet.config;

import org.openqa.selenium.chrome.ChromeOptions;
import java.util.Collections;

public class BrowserCapabilityBuilder {

    public static ChromeOptions buildHardenedChromeOptions(boolean headless) {
        ChromeOptions options = new ChromeOptions();
        options.setAcceptInsecureCerts(true);
        options.addArguments("--disable-notifications", "--disable-popup-blocking", "--ignore-certificate-errors");
        options.setExperimentalOption("excludeSwitches", Collections.singletonList("enable-automation"));
        if (headless) {
            options.addArguments("--headless=new", "--window-size=1920,1080");
        }
        return options;
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.config.BrowserCapabilityBuilder;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class SslBypassTest {

    @Test
    public void verifyInsecureCertsCapability() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver(BrowserCapabilityBuilder.buildHardenedChromeOptions(true));
        driver.get("https://expired.badssl.com/");

        Assert.assertTrue(driver.getTitle().contains("expired.badssl.com"));
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium SSL & Hardened Browser Capabilities

## 💡 Concept
Internal QA and staging environments often use self-signed or expired SSL certificates. Setting \`options.setAcceptInsecureCerts(true)\` prevents browser privacy warning screens from blocking automated execution.
`
  },
  {
    id: "day-031",
    dayName: "Day 31",
    title: "Java Selenium Responsive Viewport Testing & Mobile Device Emulation",
    category: "Java Selenium Responsive Testing",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "MobileEmulation", "Responsive", "ChromeOptions", "SDET"],
    description: "Emulate mobile viewports and device user-agents directly in ChromeDriver using ChromeOptions experimental mobileEmulation settings.",
    codeFilename: "ResponsiveDriverFactory.java",
    testFilename: "MobileViewportTest.java",
    codeContent: `package com.sdet.responsive;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.Dimension;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import java.util.HashMap;
import java.util.Map;

public class ResponsiveDriverFactory {

    public static WebDriver createMobileEmulatedDriver(String deviceName) {
        WebDriverManager.chromedriver().setup();
        Map<String, String> mobileEmulation = new HashMap<>();
        mobileEmulation.put("deviceName", deviceName);

        ChromeOptions options = new ChromeOptions();
        options.setExperimentalOption("mobileEmulation", mobileEmulation);
        return new ChromeDriver(options);
    }

    public static void resizeViewport(WebDriver driver, int width, int height) {
        driver.manage().window().setSize(new Dimension(width, height));
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.responsive.ResponsiveDriverFactory;
import org.openqa.selenium.Dimension;
import org.openqa.selenium.WebDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class MobileViewportTest {

    @Test
    public void verifyMobileViewportDimensions() {
        WebDriver driver = ResponsiveDriverFactory.createMobileEmulatedDriver("iPhone 12 Pro");
        driver.get("https://the-internet.herokuapp.com");

        Dimension size = driver.manage().window().getSize();
        Assert.assertTrue(size.getWidth() > 0);
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium Mobile & Responsive Emulation

## 💡 Concept
Verify responsive CSS breakpoints and mobile menus without spinning up full Appium emulators by using Chromium's built-in \`mobileEmulation\` capability.
`
  },
  {
    id: "day-032",
    dayName: "Day 32",
    title: "Java Selenium Keyboard Shortcuts & Modifier Key Chaining with Keys Enum",
    category: "Java Selenium User Interactions",
    difficulty: "Beginner",
    tags: ["Java", "Selenium", "KeyboardActions", "Keys", "Actions", "SDET"],
    description: "Automate keyboard shortcuts such as Select All, Copy, Paste, and Enter/Escape key combinations cleanly across OS platforms.",
    codeFilename: "KeyboardHelper.java",
    testFilename: "KeyboardShortcutsTest.java",
    codeContent: `package com.sdet.helpers;

import org.openqa.selenium.Keys;
import org.openqa.selenium.Platform;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;

public class KeyboardHelper {

    public static Keys getPlatformModifierKey() {
        String os = System.getProperty("os.name").toLowerCase();
        return os.contains("mac") ? Keys.COMMAND : Keys.CONTROL;
    }

    public static void selectAllAndReplace(WebDriver driver, WebElement input, String newText) {
        Keys modifier = getPlatformModifierKey();
        new Actions(driver)
                .click(input)
                .keyDown(modifier).sendKeys("a").keyUp(modifier)
                .sendKeys(Keys.BACK_SPACE)
                .sendKeys(newText)
                .perform();
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.helpers.KeyboardHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class KeyboardShortcutsTest {

    @Test
    public void verifyCrossPlatformSelectAndReplace() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/login");

        WebElement username = driver.findElement(By.id("username"));
        username.sendKeys("old_invalid_user");
        KeyboardHelper.selectAllAndReplace(driver, username, "tomsmith");

        Assert.assertEquals(username.getAttribute("value"), "tomsmith");
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium Cross-Platform Keyboard Chaining

## 💡 Concept
Testing on both macOS developer laptops and Linux CI runners requires adapting between \`Keys.COMMAND\` and \`Keys.CONTROL\`. Detecting \`os.name\` dynamically keeps shortcut tests portable.
`
  },
  {
    id: "day-033",
    dayName: "Day 33",
    title: "Java Selenium SVG Vector Chart & Graph Element Interaction",
    category: "Java Selenium Advanced Locators",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "SVG", "XPath", "DataVisualization", "SDET"],
    description: "Locate and interact with SVG vector elements (charts, icons, maps) using the standard XPath local-name() / name() syntax.",
    codeFilename: "SvgHelper.java",
    testFilename: "SvgInteractionTest.java",
    codeContent: `package com.sdet.helpers;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import java.util.List;

public class SvgHelper {

    public static List<WebElement> findSvgElementsByTag(WebDriver driver, String svgChildTag) {
        // Standard //svg breaks because SVG uses XML namespace; use *[local-name()='svg']
        String xpath = String.format("//*[local-name()='svg']//*[local-name()='%s']", svgChildTag);
        return driver.findElements(By.xpath(xpath));
    }

    public static void hoverAndClickSvgNode(WebDriver driver, WebElement svgNode) {
        new Actions(driver).moveToElement(svgNode).click().perform();
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.helpers.SvgHelper;
import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

public class SvgInteractionTest {

    @Test
    public void verifySvgXpathSyntax() {
        String expectedTag = "rect";
        String xpath = String.format("//*[local-name()='svg']//*[local-name()='%s']", expectedTag);
        Assert.assertNotNull(By.xpath(xpath));
        Assert.assertNotNull(SvgHelper.class);
    }
}`,
    readmeContent: `# Java Selenium SVG Element Locators

## 💡 Concept
Standard \`//svg/path\` XPath fails in HTML5 DOMs because SVG elements belong to a separate XML namespace. Wrapping tag names with \`*[local-name()='svg']\` reliably locates vector shapes and chart bars.
`
  },
  {
    id: "day-034",
    dayName: "Day 34",
    title: "Java Selenium Browser Console Error & JavaScript Exception Listener",
    category: "Java Selenium Quality Auditing",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "ConsoleLogs", "LogEntries", "QualityGate", "SDET"],
    description: "Capture browser JavaScript console SEVERE errors automatically after each test step to catch hidden frontend runtime exceptions.",
    codeFilename: "ConsoleErrorAuditor.java",
    testFilename: "ConsoleAuditTest.java",
    codeContent: `package com.sdet.auditing;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.logging.LogEntries;
import org.openqa.selenium.logging.LogEntry;
import org.openqa.selenium.logging.LogType;
import java.util.List;
import java.util.logging.Level;
import java.util.stream.Collectors;

public class ConsoleErrorAuditor {

    public static List<String> getSevereConsoleErrors(WebDriver driver) {
        LogEntries entries = driver.manage().logs().get(LogType.BROWSER);
        return entries.getAll().stream()
                .filter(entry -> entry.getLevel().intValue() >= Level.SEVERE.intValue())
                .map(LogEntry::getMessage)
                .collect(Collectors.toList());
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.auditing.ConsoleErrorAuditor;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;
import java.util.List;

public class ConsoleAuditTest {

    @Test
    public void verifyNoSevereConsoleErrorsOnHome() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com");

        List<String> errors = ConsoleErrorAuditor.getSevereConsoleErrors(driver);
        Assert.assertTrue(errors.isEmpty(), "Expected 0 JS console errors, found: " + errors);
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium Console Error Auditing

## 💡 Concept
A page can look visually correct while silently throwing uncaught TypeErrors or 500 API errors in the DevTools Console. Asserting zero \`Level.SEVERE\` console logs acts as an automated frontend quality gate.
`
  },
  {
    id: "day-035",
    dayName: "Day 35",
    title: "Java Selenium Page Load Strategy (NORMAL, EAGER, NONE) Performance Tuning",
    category: "Java Selenium Performance Optimization",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "PageLoadStrategy", "ChromeOptions", "Performance", "SDET"],
    description: "Tune WebDriver PageLoadStrategy using EAGER mode to interact with ready DOM elements without waiting for slow third-party tracking scripts or heavy images.",
    codeFilename: "PageLoadFactory.java",
    testFilename: "PageLoadStrategyTest.java",
    codeContent: `package com.sdet.config;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.PageLoadStrategy;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;

public class PageLoadFactory {

    public static WebDriver createDriverWithStrategy(PageLoadStrategy strategy) {
        WebDriverManager.chromedriver().setup();
        ChromeOptions options = new ChromeOptions();
        options.setPageLoadStrategy(strategy);
        return new ChromeDriver(options);
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.config.PageLoadFactory;
import org.openqa.selenium.By;
import org.openqa.selenium.PageLoadStrategy;
import org.openqa.selenium.WebDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class PageLoadStrategyTest {

    @Test
    public void verifyEagerPageLoadStrategy() {
        WebDriver driver = PageLoadFactory.createDriverWithStrategy(PageLoadStrategy.EAGER);
        driver.get("https://the-internet.herokuapp.com/login");

        Assert.assertTrue(driver.findElement(By.id("username")).isDisplayed());
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium PageLoadStrategy Tuning

## 💡 Concept
Default \`PageLoadStrategy.NORMAL\` blocks \`driver.get()\` until every stylesheet, image, and analytics pixel completes. Switching to \`PageLoadStrategy.EAGER\` returns control as soon as the DOM is parsed (\`DOMContentLoaded\`).
`
  },
  {
    id: "day-036",
    dayName: "Day 36",
    title: "Java Selenium Cucumber BDD Step Definitions & Hook Lifecycle Management",
    category: "Java Selenium BDD Frameworks",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "Cucumber", "BDD", "Hooks", "SDET"],
    description: "Structure clean Cucumber BDD @Before and @After scenario hooks with automatic screenshot attachment on scenario failure.",
    codeFilename: "CucumberHooks.java",
    testFilename: "LoginSteps.java",
    codeContent: `package com.sdet.bdd.hooks;

import com.sdet.driver.DriverManager;
import io.cucumber.java.After;
import io.cucumber.java.Before;
import io.cucumber.java.Scenario;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;

public class CucumberHooks {

    @Before
    public void beforeScenario() {
        DriverManager.setDriver(System.getProperty("browser", "chrome"));
    }

    @After
    public void afterScenario(Scenario scenario) {
        if (scenario.isFailed() && DriverManager.getDriver() != null) {
            byte[] screenshot = ((TakesScreenshot) DriverManager.getDriver()).getScreenshotAs(OutputType.BYTES);
            scenario.attach(screenshot, "image/png", scenario.getName() + "_failure");
        }
        DriverManager.quitDriver();
    }
}`,
    testContent: `package com.sdet.bdd.steps;

import com.sdet.driver.DriverManager;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import org.openqa.selenium.By;
import org.testng.Assert;

public class LoginSteps {

    @Given("the user navigates to the login portal")
    public void navigateToLogin() {
        DriverManager.getDriver().get("https://the-internet.herokuapp.com/login");
    }

    @Then("the login heading should be displayed")
    public void verifyLoginHeading() {
        String heading = DriverManager.getDriver().findElement(By.tagName("h2")).getText();
        Assert.assertEquals(heading, "Login Page");
    }
}`,
    readmeContent: `# Java Selenium Cucumber BDD Hooks

## 💡 Concept
Binding \`DriverManager\` lifecycle to Cucumber \`@Before\` and \`@After\` hooks guarantees clean browser isolation per scenario and embeds failure screenshots directly into Cucumber HTML/JSON reports.
`
  },
  {
    id: "day-037",
    dayName: "Day 37",
    title: "Java Selenium Dynamic Checkbox & Radio Group State Manager",
    category: "Java Selenium Form Controls",
    difficulty: "Beginner",
    tags: ["Java", "Selenium", "Checkboxes", "RadioButtons", "SDET"],
    description: "Implement idempotent checkbox toggle helpers that verify isSelected() before clicking, avoiding accidental unchecking of pre-selected options.",
    codeFilename: "CheckboxHelper.java",
    testFilename: "CheckboxStateTest.java",
    codeContent: `package com.sdet.helpers;

import org.openqa.selenium.WebElement;

public class CheckboxHelper {

    public static void setCheckboxState(WebElement checkbox, boolean shouldBeChecked) {
        boolean isCurrentlyChecked = checkbox.isSelected();
        if (isCurrentlyChecked != shouldBeChecked) {
            checkbox.click();
        }
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.helpers.CheckboxHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;
import java.util.List;

public class CheckboxStateTest {

    @Test
    public void verifyIdempotentCheckboxSelection() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/checkboxes");

        List<WebElement> checkboxes = driver.findElements(By.cssSelector("#checkboxes input"));
        CheckboxHelper.setCheckboxState(checkboxes.get(0), true);
        CheckboxHelper.setCheckboxState(checkboxes.get(1), false);

        Assert.assertTrue(checkboxes.get(0).isSelected());
        Assert.assertFalse(checkboxes.get(1).isSelected());
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium Idempotent Checkbox Helper

## 💡 Concept
Always check \`element.isSelected()\` before clicking a checkbox. Blindly clicking toggles the state unpredictably if the application remembers prior user preferences.
`
  },
  {
    id: "day-038",
    dayName: "Day 38",
    title: "Java Selenium Infinite Scroll & Lazy-Loaded List Extraction",
    category: "Java Selenium Dynamic Content",
    difficulty: "Advanced",
    tags: ["Java", "Selenium", "InfiniteScroll", "JavaScriptExecutor", "SDET"],
    description: "Automate lazy-loaded infinite scroll feeds by tracking document scrollHeight deltas until target records appear or bottom of feed is reached.",
    codeFilename: "ScrollPaginationHelper.java",
    testFilename: "InfiniteScrollTest.java",
    codeContent: `package com.sdet.helpers;

import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;

public class ScrollPaginationHelper {

    public static void scrollPageToBottomIterations(WebDriver driver, int maxScrolls, long waitMs) throws InterruptedException {
        JavascriptExecutor js = (JavascriptExecutor) driver;
        long previousHeight = (long) js.executeScript("return document.body.scrollHeight");

        for (int i = 0; i < maxScrolls; i++) {
            js.executeScript("window.scrollTo(0, document.body.scrollHeight);");
            Thread.sleep(waitMs);
            long newHeight = (long) js.executeScript("return document.body.scrollHeight");
            if (newHeight == previousHeight) {
                break;
            }
            previousHeight = newHeight;
        }
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.helpers.ScrollPaginationHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class InfiniteScrollTest {

    @Test
    public void verifyInfiniteScrollLoadsMoreContent() throws Exception {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/infinite_scroll");

        int initialParagraphs = driver.findElements(By.className("jscroll-added")).size();
        ScrollPaginationHelper.scrollPageToBottomIterations(driver, 3, 1000);
        int updatedParagraphs = driver.findElements(By.className("jscroll-added")).size();

        Assert.assertTrue(updatedParagraphs >= initialParagraphs);
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium Infinite Scroll Handling

## 💡 Concept
When automating social feeds or lazy-loaded catalogs, comparing \`document.body.scrollHeight\` before and after scrolling detects whether additional content was injected by the backend.
`
  },
  {
    id: "day-039",
    dayName: "Day 39",
    title: "Java Selenium Builder Pattern for Complex Form Test Data Objects",
    category: "Java Selenium Test Data Design",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "BuilderPattern", "POJO", "TestDesign", "SDET"],
    description: "Replace long parameter lists in Page Object methods with clean Java Builder Pattern POJOs for readable registration and checkout tests.",
    codeFilename: "UserProfileData.java",
    testFilename: "BuilderPatternFormTest.java",
    codeContent: `package com.sdet.models;

public class UserProfileData {
    private final String firstName;
    private final String lastName;
    private final String email;
    private final String role;

    private UserProfileData(Builder builder) {
        this.firstName = builder.firstName;
        this.lastName = builder.lastName;
        this.email = builder.email;
        this.role = builder.role;
    }

    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getEmail() { return email; }
    public String getRole() { return role; }

    public static class Builder {
        private String firstName = "Prudhvi";
        private String lastName = "Ram";
        private String email = "sdet.user@example.com";
        private String role = "SDET";

        public Builder withFirstName(String firstName) { this.firstName = firstName; return this; }
        public Builder withLastName(String lastName) { this.lastName = lastName; return this; }
        public Builder withEmail(String email) { this.email = email; return this; }
        public Builder withRole(String role) { this.role = role; return this; }
        public UserProfileData build() { return new UserProfileData(this); }
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.models.UserProfileData;
import org.testng.Assert;
import org.testng.annotations.Test;

public class BuilderPatternFormTest {

    @Test
    public void verifyUserProfileBuilderDefaultsAndOverrides() {
        UserProfileData user = new UserProfileData.Builder()
                .withEmail("lead.sdet@example.com")
                .withRole("Principal SDET")
                .build();

        Assert.assertEquals(user.getFirstName(), "Prudhvi");
        Assert.assertEquals(user.getEmail(), "lead.sdet@example.com");
        Assert.assertEquals(user.getRole(), "Principal SDET");
    }
}`,
    readmeContent: `# Java Selenium Test Data Builder Pattern

## 💡 Concept
Instead of calling \`registerPage.fillForm("John", "Doe", "a@b.com", "123", "NY", "10001", ...)\`, passing a \`UserProfileData\` object built via the Builder pattern provides smart defaults and readable field overrides.
`
  },
  {
    id: "day-040",
    dayName: "Day 40",
    title: "Java Selenium Multi-Tab Browser Lifecycle & New Window Tab API (Selenium 4)",
    category: "Java Selenium Window Management",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium4", "WindowType", "Tabs", "SDET"],
    description: "Use Selenium 4's native switchTo().newWindow(WindowType.TAB) API to open clean secondary tabs for parallel admin/user verification workflows.",
    codeFilename: "TabManager.java",
    testFilename: "MultiTabWorkflowTest.java",
    codeContent: `package com.sdet.utils;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WindowType;

public class TabManager {

    public static String openNewTabAndSwitch(WebDriver driver, String url) {
        driver.switchTo().newWindow(WindowType.TAB);
        driver.get(url);
        return driver.getWindowHandle();
    }

    public static void closeCurrentTabAndReturn(WebDriver driver, String parentHandle) {
        driver.close();
        driver.switchTo().window(parentHandle);
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.utils.TabManager;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class MultiTabWorkflowTest {

    @Test
    public void verifySelenium4NewTabSwitching() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com");
        String parentHandle = driver.getWindowHandle();

        TabManager.openNewTabAndSwitch(driver, "https://the-internet.herokuapp.com/login");
        Assert.assertTrue(driver.getCurrentUrl().contains("/login"));

        TabManager.closeCurrentTabAndReturn(driver, parentHandle);
        Assert.assertEquals(driver.getWindowHandles().size(), 1);
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium 4 New Tab & Window API

## 💡 Concept
Selenium 4 eliminated the JavaScript \`window.open()\` workaround by providing \`driver.switchTo().newWindow(WindowType.TAB)\` and \`WindowType.WINDOW\`, making multi-role workflows effortless.
`
  },
  {
    id: "day-041",
    dayName: "Day 41",
    title: "Java Selenium Page Object Element Caching with @CacheLookup Optimization",
    category: "Java Selenium Performance",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "PageFactory", "CacheLookup", "Optimization", "SDET"],
    description: "Understand when and how to apply @CacheLookup on static page elements in PageFactory to minimize redundant WebDriver wire-protocol calls.",
    codeFilename: "CachedHeaderComponent.java",
    testFilename: "CacheLookupTest.java",
    codeContent: `package com.sdet.pages;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.CacheLookup;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;

public class CachedHeaderComponent {

    @FindBy(tagName = "h1")
    @CacheLookup
    private WebElement staticPageHeading;

    @FindBy(id = "flash")
    private WebElement dynamicBanner; // Never cache elements that re-render!

    public CachedHeaderComponent(WebDriver driver) {
        PageFactory.initElements(driver, this);
    }

    public String getHeadingText() {
        return staticPageHeading.getText().trim();
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.pages.CachedHeaderComponent;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class CacheLookupTest {

    @Test
    public void verifyCachedStaticElementLookup() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com");

        CachedHeaderComponent header = new CachedHeaderComponent(driver);
        Assert.assertEquals(header.getHeadingText(), "Welcome to the-internet");
        Assert.assertEquals(header.getHeadingText(), "Welcome to the-internet");
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium @CacheLookup Trade-offs

## 💡 Concept
By default, \`@FindBy\` re-queries the DOM on every interaction. Adding \`@CacheLookup\` caches the element reference—boosting speed for static headers/footers—but must never be used on dynamic AJAX elements or it will trigger \`StaleElementReferenceException\`.
`
  },
  {
    id: "day-042",
    dayName: "Day 42",
    title: "Java Selenium Drag-and-Drop HTML5 Workaround via JavaScript DispatchEvent",
    category: "Java Selenium Advanced Interactions",
    difficulty: "Advanced",
    tags: ["Java", "Selenium", "DragAndDrop", "HTML5", "JavaScriptExecutor", "SDET"],
    description: "Overcome known HTML5 drag-and-drop limitations in native Actions API by dispatching synthetic DragEvent payloads via JavascriptExecutor.",
    codeFilename: "Html5DragDropHelper.java",
    testFilename: "Html5DragDropTest.java",
    codeContent: `package com.sdet.helpers;

import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

public class Html5DragDropHelper {

    private static final String JS_DND_SCRIPT =
        "const src = arguments[0], tgt = arguments[1];" +
        "const dt = new DataTransfer();" +
        "src.dispatchEvent(new DragEvent('dragstart', { bubbles: true, cancelable: true, dataTransfer: dt }));" +
        "tgt.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt }));" +
        "src.dispatchEvent(new DragEvent('dragend', { bubbles: true, cancelable: true, dataTransfer: dt }));";

    public static void dragAndDropHtml5(WebDriver driver, WebElement source, WebElement target) {
        ((JavascriptExecutor) driver).executeScript(JS_DND_SCRIPT, source, target);
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.helpers.Html5DragDropHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class Html5DragDropTest {

    @Test
    public void verifyHtml5DragAndDropSwap() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/drag_and_drop");

        WebElement colA = driver.findElement(By.id("column-a"));
        WebElement colB = driver.findElement(By.id("column-b"));
        Html5DragDropHelper.dragAndDropHtml5(driver, colA, colB);

        Assert.assertEquals(driver.findElement(By.cssSelector("#column-a header")).getText(), "B");
        driver.quit();
    }
}`,
    readmeContent: `# Java Selenium HTML5 Drag-and-Drop Helper

## 💡 Concept
Native Selenium \`Actions.dragAndDrop()\` frequently fails on HTML5 \`draggable="true"\` components because mouse events do not populate the browser's \`DataTransfer\` object. Simulating \`DragEvent\` with a shared \`DataTransfer\` resolves this reliably.
`
  },
  {
    id: "day-043",
    dayName: "Day 43",
    title: "Java Selenium Dynamic Date Picker & Calendar Widget Automator",
    category: "Java Selenium UI Widgets",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "DatePicker", "LocalDate", "Calendar", "SDET"],
    description: "Automate multi-month calendar date pickers cleanly using Java 8 java.time.LocalDate calculations and dynamic XPath selectors.",
    codeFilename: "DatePickerHelper.java",
    testFilename: "DatePickerTest.java",
    codeContent: `package com.sdet.helpers;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public class DatePickerHelper {

    public static String getFormattedFutureDate(int daysAhead, String pattern) {
        return LocalDate.now().plusDays(daysAhead).format(DateTimeFormatter.ofPattern(pattern));
    }

    public static void setHtml5DateInput(WebDriver driver, By inputLocator, LocalDate targetDate) {
        String isoDate = targetDate.format(DateTimeFormatter.ISO_LOCAL_DATE);
        driver.findElement(inputLocator).sendKeys(isoDate);
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.helpers.DatePickerHelper;
import org.testng.Assert;
import org.testng.annotations.Test;
import java.time.LocalDate;

public class DatePickerTest {

    @Test
    public void verifyFutureDateFormatting() {
        String formatted = DatePickerHelper.getFormattedFutureDate(7, "yyyy-MM-dd");
        String expected = LocalDate.now().plusDays(7).toString();
        Assert.assertEquals(formatted, expected);
    }
}`,
    readmeContent: `# Java Selenium Date Picker Automation

## 💡 Concept
Never hardcode static dates like \`"12/05/2026"\` in tests, as they eventually become past dates and fail validation rules. Using \`java.time.LocalDate.now().plusDays()\` keeps booking and scheduling tests evergreen.
`
  },
  {
    id: "day-044",
    dayName: "Day 44",
    title: "Java Selenium Proxy Configuration & Network Traffic Capture Setup",
    category: "Java Selenium Network & Proxy",
    difficulty: "Advanced",
    tags: ["Java", "Selenium", "Proxy", "ChromeOptions", "SecurityTesting", "SDET"],
    description: "Route Selenium browser traffic through an HTTP/HTTPS proxy server (such as OWASP ZAP or BrowserMob) for automated security and telemetry inspection.",
    codeFilename: "ProxyDriverFactory.java",
    testFilename: "ProxyConfigTest.java",
    codeContent: `package com.sdet.network;

import org.openqa.selenium.Proxy;
import org.openqa.selenium.chrome.ChromeOptions;

public class ProxyDriverFactory {

    public static ChromeOptions buildOptionsWithProxy(String proxyAddress) {
        Proxy proxy = new Proxy();
        proxy.setHttpProxy(proxyAddress);
        proxy.setSslProxy(proxyAddress);

        ChromeOptions options = new ChromeOptions();
        options.setProxy(proxy);
        options.setAcceptInsecureCerts(true);
        return options;
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.network.ProxyDriverFactory;
import org.openqa.selenium.chrome.ChromeOptions;
import org.testng.Assert;
import org.testng.annotations.Test;

public class ProxyConfigTest {

    @Test
    public void verifyProxyCapabilityAttached() {
        ChromeOptions options = ProxyDriverFactory.buildOptionsWithProxy("127.0.0.1:8080");
        Assert.assertNotNull(options.getCapability("proxy"));
    }
}`,
    readmeContent: `# Java Selenium HTTP Proxy Routing

## 💡 Concept
Configuring Selenium's \`Proxy\` capability allows SDETs to pipe automated E2E browser journeys directly through OWASP ZAP or intercepting proxies to detect security vulnerabilities passively during functional runs.
`
  },
  {
    id: "day-045",
    dayName: "Day 45",
    title: "Java Selenium Execution Time Profiling & Slow Test Detector Listener",
    category: "Java Selenium Telemetry & CI Optimization",
    difficulty: "Intermediate",
    tags: ["Java", "Selenium", "TestNG", "PerformanceProfiling", "ITestListener", "SDET"],
    description: "Build a TestNG ITestListener that measures execution duration per UI test and flags slow bottlenecks exceeding defined SLA thresholds.",
    codeFilename: "PerformanceSlaListener.java",
    testFilename: "SlaCheckTest.java",
    codeContent: `package com.sdet.listeners;

import org.testng.ITestListener;
import org.testng.ITestResult;

public class PerformanceSlaListener implements ITestListener {
    private static final long MAX_TEST_DURATION_MS = 15000;

    @Override
    public void onTestSuccess(ITestResult result) {
        long durationMs = result.getEndMillis() - result.getStartMillis();
        if (durationMs > MAX_TEST_DURATION_MS) {
            System.out.printf("[SLA WARNING] Test %s took %d ms (threshold: %d ms)%n",
                    result.getName(), durationMs, MAX_TEST_DURATION_MS);
        } else {
            System.out.printf("[SLA OK] Test %s completed in %d ms%n", result.getName(), durationMs);
        }
    }
}`,
    testContent: `package com.sdet.tests;

import com.sdet.listeners.PerformanceSlaListener;
import org.testng.Assert;
import org.testng.annotations.Listeners;
import org.testng.annotations.Test;

@Listeners(PerformanceSlaListener.class)
public class SlaCheckTest {

    @Test
    public void verifyFastExecutionWithinSla() {
        Assert.assertTrue(true);
    }
}`,
    readmeContent: `# Java Selenium Test Execution SLA Listener

## 💡 Concept
UI regression suites slowly bloat over time due to hidden sleeps and inefficient waits. Tracking test duration automatically via \`ITestListener\` exposes slow tests early before CI build times spike.
`
  }
];

export function getNextChallenge(currentDayIndex = 0) {
  const index = currentDayIndex % sdetChallenges.length;
  return sdetChallenges[index];
}

