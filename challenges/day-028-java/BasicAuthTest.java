package com.sdet.tests;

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
}