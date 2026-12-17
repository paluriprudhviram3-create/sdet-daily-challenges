package com.sdet.tests;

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
}