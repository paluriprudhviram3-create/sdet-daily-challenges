package com.sdet.utils;

import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;

public class VisualCaptureUtils {

    public static Path captureElementScreenshot(WebElement element, Path destination) throws IOException {
        File src = element.getScreenshotAs(OutputType.FILE);
        Files.createDirectories(destination.getParent());
        return Files.copy(src.toPath(), destination, StandardCopyOption.REPLACE_EXISTING);
    }

    public static byte[] captureViewportBytes(WebDriver driver) {
        return ((TakesScreenshot) driver).getScreenshotAs(OutputType.BYTES);
    }
}