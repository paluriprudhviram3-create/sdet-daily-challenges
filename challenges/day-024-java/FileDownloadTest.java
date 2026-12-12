package com.sdet.tests;

import com.sdet.helpers.DownloadHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;
import java.nio.file.Files;
import java.nio.file.Path;

public class FileDownloadTest {

    @Test
    public void verifyFileDownloadCompleted() throws Exception {
        Path tempDir = Files.createTempDirectory("sdet_downloads");
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver(DownloadHelper.getOptionsWithDownloadDir(tempDir.toAbsolutePath().toString()));
        driver.get("https://the-internet.herokuapp.com/download");

        String fileName = driver.findElement(By.cssSelector(".example a")).getText();
        driver.findElement(By.cssSelector(".example a")).click();

        boolean downloaded = DownloadHelper.waitForFileDownload(tempDir.toAbsolutePath().toString(), fileName, 15);
        Assert.assertTrue(downloaded, "Downloaded file should exist and be non-empty");
        driver.quit();
    }
}