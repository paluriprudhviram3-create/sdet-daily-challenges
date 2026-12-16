package com.sdet.auth;

import org.openqa.selenium.HasAuthentication;
import org.openqa.selenium.UsernameAndPassword;
import org.openqa.selenium.WebDriver;
import java.net.URI;
import java.util.function.Predicate;

public class AuthHelper {

    public static void registerBasicAuth(WebDriver driver, String hostSubstring, String username, String password) {
        Predicate<URI> uriPredicate = uri -> uri.getHost().contains(hostSubstring);
        ((HasAuthentication) driver).register(uriPredicate, UsernameAndPassword.of(username, password));
    }
}