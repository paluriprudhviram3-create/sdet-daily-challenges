package com.sdet.utils;

import org.openqa.selenium.By;
import org.openqa.selenium.StaleElementReferenceException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

public class ResilientElementActions {

    public static void safeClick(WebDriver driver, By locator, int maxAttempts) {
        for (int attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                WebElement element = driver.findElement(locator);
                element.click();
                return;
            } catch (StaleElementReferenceException e) {
                if (attempt == maxAttempts) {
                    throw e;
                }
                System.out.println("[ResilientClick] Caught StaleElement, retrying attempt " + attempt);
            }
        }
    }

    public static String safeGetText(WebDriver driver, By locator, int maxAttempts) {
        for (int attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                return driver.findElement(locator).getText().trim();
            } catch (StaleElementReferenceException e) {
                if (attempt == maxAttempts) throw e;
            }
        }
        return "";
    }
}