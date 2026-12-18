package com.sdet.tests;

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
}