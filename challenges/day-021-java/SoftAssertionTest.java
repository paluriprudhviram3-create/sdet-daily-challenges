package com.sdet.tests;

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
}