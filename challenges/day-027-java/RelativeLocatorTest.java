package com.sdet.tests;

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
}