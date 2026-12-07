package com.sdet.utils;

import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;

public class WebStorageHelper {

    public static void setLocalStorageItem(WebDriver driver, String key, String value) {
        ((JavascriptExecutor) driver).executeScript(
            "window.localStorage.setItem(arguments[0], arguments[1]);", key, value);
    }

    public static String getLocalStorageItem(WebDriver driver, String key) {
        return (String) ((JavascriptExecutor) driver).executeScript(
            "return window.localStorage.getItem(arguments[0]);", key);
    }

    public static void removeLocalStorageItem(WebDriver driver, String key) {
        ((JavascriptExecutor) driver).executeScript(
            "window.localStorage.removeItem(arguments[0]);", key);
    }

    public static void clearLocalStorage(WebDriver driver) {
        ((JavascriptExecutor) driver).executeScript("window.localStorage.clear();");
    }
}