package com.sdet.tests;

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
}