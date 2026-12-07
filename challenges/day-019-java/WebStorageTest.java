package com.sdet.tests;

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
}