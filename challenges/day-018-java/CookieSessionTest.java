package com.sdet.tests;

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
}