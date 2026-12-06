package com.sdet.utils;

import org.openqa.selenium.Cookie;
import org.openqa.selenium.WebDriver;
import java.util.Set;

public class CookieManager {

    public static void addCookie(WebDriver driver, String name, String value, String domain) {
        Cookie cookie = new Cookie.Builder(name, value)
                .domain(domain)
                .path("/")
                .isHttpOnly(false)
                .build();
        driver.manage().addCookie(cookie);
    }

    public static Cookie getCookieByName(WebDriver driver, String name) {
        return driver.manage().getCookieNamed(name);
    }

    public static Set<Cookie> getAllCookies(WebDriver driver) {
        return driver.manage().getCookies();
    }

    public static void clearAllCookies(WebDriver driver) {
        driver.manage().deleteAllCookies();
    }
}