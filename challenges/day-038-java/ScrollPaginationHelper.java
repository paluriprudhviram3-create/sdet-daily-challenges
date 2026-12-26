package com.sdet.helpers;

import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;

public class ScrollPaginationHelper {

    public static void scrollPageToBottomIterations(WebDriver driver, int maxScrolls, long waitMs) throws InterruptedException {
        JavascriptExecutor js = (JavascriptExecutor) driver;
        long previousHeight = (long) js.executeScript("return document.body.scrollHeight");

        for (int i = 0; i < maxScrolls; i++) {
            js.executeScript("window.scrollTo(0, document.body.scrollHeight);");
            Thread.sleep(waitMs);
            long newHeight = (long) js.executeScript("return document.body.scrollHeight");
            if (newHeight == previousHeight) {
                break;
            }
            previousHeight = newHeight;
        }
    }
}