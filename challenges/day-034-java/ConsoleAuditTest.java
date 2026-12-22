package com.sdet.tests;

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
}