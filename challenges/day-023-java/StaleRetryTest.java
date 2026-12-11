package com.sdet.tests;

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
}